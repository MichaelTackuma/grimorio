"""Une src/ en un solo index.html. Si existe src/personal.js (ignorado por git), lo incluye."""
import os
sh = open('src/shell.html', encoding='utf-8').read()
css = open('src/style.css', encoding='utf-8').read()
parts = (['src/personal.js'] if os.path.exists('src/personal.js') else []) + ['src/core.js', 'src/views.js', 'src/actions.js']
js = '{\n' + '\n'.join(open(p, encoding='utf-8').read() for p in parts) + '\n}'
out = sh.replace('/*CSS*/', css).replace('/*JS*/', js.replace('</script', '<\\/script'))
open('index.html', 'w', encoding='utf-8').write(out)
print('index.html', len(out), 'bytes', '(con datos personales)' if len(parts) == 4 else '')
