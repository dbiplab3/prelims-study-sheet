"""Checks news.json before it goes live. Usage: python check.py [previous-news.json]
With a previous file, also checks that nothing was removed and that new stories meet the stricter rules."""
import datetime, io, json, re, sys
from urllib.parse import urlparse

HM = ['Only one', 'Only two', 'All three', 'None']
MOVES = {'swap', 'near', 'reverse', 'scope', 'exception', 'extreme', 'infer', 'case', 'fact'}
TYPES = {'Direct', 'Statements', 'Pairs', 'Reasoning', 'Case'}
SUBJECTS = {'pol', 'eco', 'env', 'his', 'geo', 'sci', 'int'}
STORY = {'id': str, 'h': str, 'sum': str, 't': list, 'q': list, 'what': list, 'facts': list, 'p1': str, 'p2': str,
         'pro': str, 'con': str, 'm': str, 'mp': list, 'src': list, 'on': str}
QUESTION = {'id': str, 't': str, 'z': str, 'y': str, 'q': str, 'o': list, 'a': int, 'w': str, 'r': str}
ARTICLE = {'id': str, 's': str, 'p': str, 'k': str, 'h': str, 'u': str, 'g': str, 'a': list, 'on': str}
errors = []


def bad(where, msg):
    errors.append(f'{where}: {msg}')


def load(path):
    with io.open(path, encoding='utf-8') as f:
        return json.load(f)


def strings(v):
    if isinstance(v, str):
        yield v
    elif isinstance(v, (list, dict)):
        for x in (v.values() if isinstance(v, dict) else v):
            yield from strings(x)


def shape(item, spec, optional, where):
    ok = True
    for k, kind in spec.items():
        if type(item.get(k)) is not kind or item[k] in ('', []):
            bad(where, f'"{k}" is missing, empty or the wrong type')
            ok = False
    for k in set(item) - set(spec) - set(optional):
        bad(where, f'unknown field "{k}"')
    for s in strings(item):
        if re.search(r'[<>]|javascript:', s):
            bad(where, 'HTML or script is not allowed in text')
        if len(s) > 900:
            bad(where, 'one text is over 900 characters')
    if not re.fullmatch(r'[a-z0-9-]{2,40}', str(item.get('id', ''))):
        bad(where, 'id must use a-z, 0-9 and hyphens')
    return ok


def date(s, where):
    try:
        d = datetime.date.fromisoformat(s if len(s) == 10 else s + '-01')
        if d > datetime.date.today() + datetime.timedelta(days=1):
            bad(where, 'date is in the future')
        return d
    except (ValueError, TypeError):
        bad(where, 'date must be YYYY-MM-DD')


def link(u, where):
    p = urlparse(u) if isinstance(u, str) else None
    if not p or p.scheme != 'https' or not p.hostname or '.' not in p.hostname or p.username:
        bad(where, f'not a normal https link: {u}')
        return ''
    return p.hostname.removeprefix('www.')


def main():
    news, js = load('news.json'), ''.join(io.open(n, encoding='utf-8').read() for n in ('polity.js', 'more.js', 'deep.js'))
    old = load(sys.argv[1]) if len(sys.argv) > 1 else None
    topics = set(re.findall(r"\{id:'(\w+)',(?:s:'\w+',)?n:'[^']*',k:", js))
    fixed = set(re.findall(r"\{id:'(\w+)',t:'", js))
    if len(topics) < 30 or len(fixed) < 100:
        bad('check.py', f'could not read the study files ({len(topics)} topics, {len(fixed)} questions)')
    if set(news) != {'updated', 'lead', 'stories', 'questions', 'articles'}:
        bad('news.json', 'top level must be updated, lead, stories, questions, articles')
        return
    date(news['updated'], 'updated')
    ids = {k: [x.get('id') for x in news[k]] for k in ('stories', 'questions', 'articles')}
    for k, v in ids.items():
        if len(set(v)) != len(v):
            bad(k, 'two items share an id')
    if set(ids['questions']) & fixed:
        bad('questions', 'an id is already used in the study files')
    allq = fixed | set(ids['questions'])
    was = {k: {x['id']: x for x in old[k]} for k in ids} if old else None

    for s in news['stories']:
        w = f"story {s.get('id')}"
        if not shape(s, STORY, {'old'}, w):
            continue
        d = date(s['on'], w)
        for t in s['t']:
            if t not in topics: bad(w, f'unknown topic "{t}"')
        for q in s['q']:
            if q not in allq: bad(w, f'unknown question "{q}"')
        pairs = [x for x in s['src'] if isinstance(x, list) and len(x) == 2]
        if len(pairs) != len(s['src']): bad(w, 'each source must be [name, link]')
        hosts = {link(u, w) for _, u in pairs}
        if was is not None and s['id'] not in was['stories']:
            if len(hosts) < 2: bad(w, 'a new story needs sources from two different sites')
            if len(s['on']) != 10: bad(w, 'a new story needs a full date')
            elif d and (datetime.date.today() - d).days > 14: bad(w, 'a new story must be from the last 14 days')
            if len(s['h']) > 90: bad(w, 'headline is over 90 characters')
            if not 3 <= len(s['facts']) <= 6: bad(w, 'use 3 to 6 facts')

    for q in news['questions']:
        w = f"question {q.get('id')}"
        if not shape(q, QUESTION, {'s'}, w):
            continue
        if q['t'] not in topics: bad(w, f'unknown topic "{q["t"]}"')
        if q['z'] not in MOVES: bad(w, f'unknown move "{q["z"]}"')
        if q['y'] not in TYPES: bad(w, f'unknown type "{q["y"]}"')
        if len(q['o']) != 4 or len(set(q['o'])) != 4: bad(w, 'needs four different options')
        if not 0 <= q['a'] <= 3: bad(w, 'answer must be 0 to 3')
        if q['y'] in ('Statements', 'Pairs', 'Reasoning') and not 2 <= len(q.get('s', [])) <= 4: bad(w, 'needs 2 to 4 statements')
        if q['o'] == HM and len(q.get('s', [])) != 3: bad(w, '"Only one, Only two, All three" needs three statements')

    stories = set(ids['stories'])
    for r in news['articles']:
        w = f"article {r.get('id')}"
        if not shape(r, ARTICLE, {'n', 'part'}, w):
            continue
        date(r['on'], w)
        link(r['u'], w)
        if r['s'] not in SUBJECTS: bad(w, f'unknown subject "{r["s"]}"')
        if r.get('n') and r['n'] not in stories: bad(w, f'unknown story "{r["n"]}"')

    if news['lead'] not in stories: bad('lead', 'must be the id of a story')
    if was is not None:
        for k in ids:
            gone = set(was[k]) - set(ids[k])
            if gone: bad(k, f'items were removed: {", ".join(sorted(gone))}')
        for q in news['questions']:
            p = was['questions'].get(q.get('id'))
            if p and p['o'] != q.get('o'): bad(f"question {q['id']}", 'options changed, which would break saved answers')
        for k, most in (('stories', 3), ('questions', 6), ('articles', 5)):
            n = len(set(ids[k]) - set(was[k]))
            if n > most: bad(k, f'{n} added in one update, the limit is {most}')


try:
    main()
except (OSError, ValueError, KeyError, TypeError, AttributeError) as e:
    bad('news.json', f'could not be read: {type(e).__name__} {e}')
if errors:
    print('Not safe to publish:\n- ' + '\n- '.join(errors))
    sys.exit(1)
print('news.json passed every check')
