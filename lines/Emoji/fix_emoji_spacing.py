import glob
import os
import re


def process_file(filepath):
  with open(filepath, 'r', encoding='utf-8') as f:
    lines = f.readlines()

  processed_lines = []
  for line in lines:
    line_stripped = line.rstrip('\r\n')

    if not line_stripped:
      processed_lines.append('\n')
      continue

    # Find the first uppercase letter in the line (which marks the start of the label name)
    match = re.search(r'[A-Z]', line_stripped)
    if match:
      idx = match.start()
      # If there isn't already a space right before the uppercase letter, insert one!
      if idx > 0 and not line_stripped[idx - 1].isspace():
        line_stripped = line_stripped[:idx] + ' ' + line_stripped[idx:]

    processed_lines.append(line_stripped + '\n')

  # Overwrite the original file directly
  with open(filepath, 'w', encoding='utf-8') as f:
    f.writelines(processed_lines)

  print(f'Updated: {os.path.basename(filepath)}')


def main():
  # Find all .txt files in the current folder
  txt_files = glob.glob('*.txt')

  count = 0
  for filepath in txt_files:
    filename = os.path.basename(filepath)

    # Ignore any file whose name begins with '!'
    if filename.startswith('!'):
      print(f'Skipped: {filename}')
      continue

    process_file(filepath)
    count += 1

  print(f'\nDone! Processed {count} file(s) successfully.')


if __name__ == '__main__':
  main()
