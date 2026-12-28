"""Finds past questions for a story. Usage: python3 pastq.py word [word ...]
Prints each past question whose theme or topic id contains any of the words, as: key [topic] theme"""
import io, re, sys


def themes():
    for file, key in (('pyq.js', r'(\d{4})'), ('pyqx.js', r'((?:capf|cds|apfc)\d{4}[ab]?)')):
        for k, body in re.findall(r'(?m)^' + key + r':`([^`]*)`', io.open(file, encoding='utf-8').read()):
            m = re.fullmatch(r'([a-z]*)(\d{4})([ab]?)', k)
            name = ' '.join(x for x in (m[1].upper(), m[2], {'a': 'I', 'b': 'II'}.get(m[3], '')) if x)
            for i, line in enumerate(body.split('\n'), 1):
                topic, _, theme = line.partition(' ')
                yield f'{name}-{i}', topic, theme


if __name__ == '__main__':
    words = [w.lower() for w in sys.argv[1:]]
    if not words: sys.exit(__doc__)
    for key, topic, theme in themes():
        if any(w == topic or w in theme.lower() for w in words): print(f'{key} [{topic}] {theme}')
