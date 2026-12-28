"""Checks news.json and exams.json before they go live. Usage: python check.py [previous-news.json previous-exams.json]
With the previous files, also checks that nothing was removed and that new stories and changed exam dates meet the stricter rules."""
import datetime, io, json, re, sys
from urllib.parse import urlparse
sys.dont_write_bytecode = True  # leave no cache folder for the agents to commit by mistake
from pastq import themes

HM = ['Only one', 'Only two', 'All three', 'None']
MOVES = {'swap', 'near', 'reverse', 'scope', 'exception', 'extreme', 'infer', 'case', 'fact'}
TYPES = {'Direct', 'Statements', 'Pairs', 'Reasoning', 'Case'}
SUBJECTS = {'pol', 'eco', 'env', 'his', 'geo', 'sci', 'int'}
STORY = {'id': str, 'h': str, 'sum': str, 't': list, 'q': list, 'what': list, 'facts': list, 'p1': str, 'p2': str,
         'pro': str, 'con': str, 'm': str, 'mp': list, 'src': list, 'on': str}
QUESTION = {'id': str, 't': str, 'z': str, 'y': str, 'q': str, 'o': list, 'a': int, 'w': str, 'r': str}
ARTICLE = {'id': str, 's': str, 'p': str, 'k': str, 'h': str, 'u': str, 'g': str, 'a': list, 'on': str}
MAG = {'one': 110, 'why': 220}
EXTRA = {'id': str, 'on': str, 'k': str, 'n': str, 'w': str, 'r': str, 'src': list}
EXAM = {'id': str, 'n': str, 'on': str, 'len': int, 'who': str, 'u': str}
WHEN = ('on', 'len', 'nt', 'by', 'hold')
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


def upsc(u, where):
    if link(u, where) != 'upsc.gov.in':
        bad(where, 'the link must be on upsc.gov.in')


def exam_day(s, where):
    try:
        d = datetime.date.fromisoformat(s)
        if not datetime.date(2026, 1, 1) <= d <= datetime.date.today() + datetime.timedelta(days=1100):
            bad(where, f'{s} is not a likely exam date')
        return d
    except (ValueError, TypeError):
        bad(where, f'date must be YYYY-MM-DD, not {s}')


def exams(topics):
    new, today = load('exams.json'), datetime.date.today()
    old = load(sys.argv[2]) if len(sys.argv) > 2 else None
    if set(new) != {'checked', 'cal', 'exams'} or set(new['cal']) != {'n', 'on', 'u'}:
        bad('exams.json', 'top level must be checked, cal (n, on, u) and exams')
        return
    checked = date(new['checked'], 'exams checked')
    date(new['cal']['on'], 'exams cal')
    upsc(new['cal']['u'], 'exams cal')
    if any(re.search('[<>]', s) for s in strings(new['cal'])): bad('exams cal', 'HTML is not allowed')
    ids = [e.get('id') for e in new['exams']]
    if len(set(ids)) != len(ids): bad('exams', 'two exams share an id')
    was = {e['id']: e for e in old['exams']} if old else {}
    moved = 0
    for e in new['exams']:
        w = f"exam {e.get('id')}"
        if not shape(e, EXAM, {'nt', 'by', 'g', 't', 'was', 'hold'}, w):
            continue
        upsc(e['u'], w)
        on = exam_day(e['on'], w)
        if not 1 <= e['len'] <= 15: bad(w, 'len must be 1 to 15 days')
        if e.get('g') not in ('', 'staff'): bad(w, 'g must be empty or "staff"')
        if e.get('hold', True) is not True: bad(w, 'hold is either true or left out')
        if 'was' in e: exam_day(e['was'], w)
        if bool(e.get('nt')) != bool(e.get('by')): bad(w, 'give both nt and by, or leave both empty')
        elif not isinstance(e.get('nt'), str) or not isinstance(e.get('by'), str): bad(w, 'nt and by must be text')
        elif e['nt']:
            a, b = exam_day(e['nt'], w), exam_day(e['by'], w)
            if a and b and on and not a <= b < on: bad(w, 'the order must be notification, last date to apply, exam')
        t = e.get('t', 0)
        if not (t is None or t == '' or isinstance(t, list) and t and set(t) <= topics): bad(w, 't must be null, "" or a list of topic ids')
        p = was.get(e['id'])
        if p is None: continue
        if any(p.get(k) != e.get(k) for k in ('n', 'g', 'who', 't')): bad(w, 'only the dates, len, hold, was and u of an existing exam may change')
        if any(p.get(k) != e.get(k) for k in WHEN):
            moved += 1
            if p['u'] == e['u']: bad(w, 'dates changed, so u must link to the new UPSC notice or revised calendar')
            if not p.get('hold') and datetime.date.fromisoformat(p['on']) < today: bad(w, 'this exam is over, so its dates cannot change')
        if p['on'] != e['on'] and e.get('was') != p['on']: bad(w, f'the exam moved, so "was" must be {p["on"]}')
        if p['on'] == e['on'] and p.get('was') != e.get('was'): bad(w, '"was" changes only when the exam date changes')
    if old:
        gone = set(was) - set(ids)
        if gone: bad('exams', f'exams were removed: {", ".join(sorted(gone))}')
        if moved > 8: bad('exams', f'{moved} exams changed at once, the limit is 8. Ask the owner to check')
        if len(set(ids) - set(was)) > 30: bad('exams', 'over 30 new exams in one update')
        if new['checked'] < old['checked']: bad('exams checked', 'cannot go back in time')
        if new['checked'] != old['checked'] and checked and (today - checked).days > 1: bad('exams checked', 'must be today in India')
        if new['checked'] == old['checked'] and (moved or set(ids) - set(was)) and checked and (today - checked).days > 1: bad('exams checked', 'update it when dates change')


def texts(v, low, high, longest):
    return isinstance(v, list) and low <= len(v) <= high and all(isinstance(x, str) and len(x) <= longest for x in v)


def magazine(g, known, w):
    """The magazine part of a story: summary line, why it matters, background, table and past questions."""
    if not isinstance(g, dict):
        bad(w, '"mag" must be an object')
        return
    for k in set(g) - {'one', 'gs', 'why', 'bg', 'tb', 'pq'}: bad(w, f'unknown field "{k}" in "mag"')
    for k, most in MAG.items():
        if not isinstance(g.get(k), str) or not g[k].strip(): bad(w, f'"{k}" is missing from "mag"')
        elif len(g[k]) > most: bad(w, f'"{k}" is over {most} characters')
    if not re.fullmatch(r'GS [1-4]( and GS [1-4])?', str(g.get('gs'))): bad(w, '"gs" must look like "GS 2" or "GS 2 and GS 3"')
    if not texts(g.get('bg'), 1, 3, 600) or not all(x.strip() for x in g['bg']): bad(w, '"bg" needs 1 to 3 paragraphs of up to 600 characters')
    if 'tb' in g:
        t = g['tb']
        if not (isinstance(t, list) and len(t) == 3 and isinstance(t[0], str) and t[0] and texts(t[1], 2, 4, 40) and isinstance(t[2], list)
                and 2 <= len(t[2]) <= 8 and all(texts(r, len(t[1]), len(t[1]), 140) for r in t[2])):
            bad(w, '"tb" must be [title, 2 to 4 column names, 2 to 8 rows], each row as long as the column names')
    if 'pq' in g:
        if not texts(g['pq'], 1, 5, 40) or len(set(g['pq'])) != len(g['pq']): bad(w, '"pq" needs 1 to 5 different past questions, or leave it out')
        else:
            for x in g['pq']:
                if x not in known: bad(w, f'"{x}" is not a past question in pyq.js or pyqx.js')


def main():
    news, js = load('news.json'), ''.join(io.open(n, encoding='utf-8').read() for n in ('polity.js', 'more.js', 'deep.js', 'bank.js', 'bank2.js'))
    old = load(sys.argv[1]) if len(sys.argv) > 1 else None
    topics = set(re.findall(r"\{id:'(\w+)',(?:s:'\w+',)?n:'[^']*',k:", js))
    fixed = set(re.findall(r"\{id:'(\w+)',t:'", js))
    if len(topics) < 30 or len(fixed) < 100:
        bad('check.py', f'could not read the study files ({len(topics)} topics, {len(fixed)} questions)')
    exams(topics)
    known = {k for k, _, _ in themes()}
    if len(known) < 2000: bad('check.py', f'could not read the past questions ({len(known)} found)')
    if set(news) != {'updated', 'lead', 'stories', 'questions', 'articles', 'extra'}:
        bad('news.json', 'top level must be updated, lead, stories, questions, articles, extra')
        return
    date(news['updated'], 'updated')
    ids = {k: [x.get('id') for x in news[k]] for k in ('stories', 'questions', 'articles', 'extra')}
    for k, v in ids.items():
        if len(set(v)) != len(v):
            bad(k, 'two items share an id')
    if set(ids['questions']) & fixed:
        bad('questions', 'an id is already used in the study files')
    allq = fixed | set(ids['questions'])
    was = {k: {x['id']: x for x in old.get(k, [])} for k in ids} if old else None

    for s in news['stories']:
        w = f"story {s.get('id')}"
        if not shape(s, STORY, {'old', 'mag'}, w):
            continue
        d = date(s['on'], w)
        for t in s['t']:
            if t not in topics: bad(w, f'unknown topic "{t}"')
        for q in s['q']:
            if q not in allq: bad(w, f'unknown question "{q}"')
        pairs = [x for x in s['src'] if isinstance(x, list) and len(x) == 2]
        if len(pairs) != len(s['src']): bad(w, 'each source must be [name, link]')
        hosts = {link(u, w) for _, u in pairs}
        if 'mag' in s: magazine(s['mag'], known, w)
        if was is not None and s['id'] in was['stories'] and 'mag' in was['stories'][s['id']] and 'mag' not in s: bad(w, '"mag" was removed')
        if was is not None and s['id'] not in was['stories']:
            if 'mag' not in s: bad(w, 'a new story needs "mag", its magazine part')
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

    for x in news['extra']:
        w = f"extra {x.get('id')}"
        if not shape(x, EXTRA, set(), w):
            continue
        d = date(x['on'], w)
        if len(x['on']) != 10: bad(w, 'needs a full date')
        if x['k'] not in ('scheme', 'report', 'heritage', 'place'): bad(w, f'unknown kind "{x["k"]}"')
        if len(x['n']) > 110 or len(x['w']) > 220 or len(x['r']) > 220: bad(w, 'keep n under 110 characters, and w and r under 220')
        for p in x['src']:
            if isinstance(p, list) and len(p) == 2 and isinstance(p[0], str) and p[0]: link(p[1], w)
            else: bad(w, 'each source must be [name, link]')
        if was is not None and x['id'] not in was['extra'] and d and (datetime.date.today() - d).days > 31: bad(w, 'a new entry must be from the last 31 days')

    if news['lead'] not in stories: bad('lead', 'must be the id of a story')
    if was is not None:
        for k in ids:
            gone = set(was[k]) - set(ids[k])
            if gone: bad(k, f'items were removed: {", ".join(sorted(gone))}')
        for q in news['questions']:
            p = was['questions'].get(q.get('id'))
            if p and p['o'] != q.get('o'): bad(f"question {q['id']}", 'options changed, which would break saved answers')
        for k, most in (('stories', 3), ('questions', 6), ('articles', 5), ('extra', 8)):
            n = len(set(ids[k]) - set(was[k]))
            if n > most: bad(k, f'{n} added in one update, the limit is {most}')


try:
    main()
except (OSError, ValueError, KeyError, TypeError, AttributeError) as e:
    bad('news.json or exams.json', f'could not be read: {type(e).__name__} {e}')
if errors:
    print('Not safe to publish:\n- ' + '\n- '.join(errors))
    sys.exit(1)
print('news.json and exams.json passed every check')
