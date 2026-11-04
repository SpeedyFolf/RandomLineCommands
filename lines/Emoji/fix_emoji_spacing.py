import os
import glob
import re

def process_file(filepath):
    # Read the file
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()

    processed_lines = []
    modified = False

    for line in lines:
        line_stripped = line.rstrip("\r\n")

        # Match leading non-word/non-space emoji/symbol block and target text/number
        match = re.match(r"^([^\w\s]+)(\w.*)$", line_stripped)

        if match:
            emoji_part, text_part = match.groups()
            processed_lines.append(f"{emoji_part} {text_part}\n")
            modified = True
        else:
            processed_lines.append(line_stripped + "\n")

    # Overwrite the original file directly
    with open(filepath, "w", encoding="utf-8") as f:
        f.writelines(processed_lines)

    print(f"Updated: {os.path.basename(filepath)}")

def main():
    # Find all .txt files in the current folder
    txt_files = glob.glob("*.txt")

    count = 0
    for filepath in txt_files:
        filename = os.path.basename(filepath)
        # Skip files that start with '!'
        if filename.startswith("!"):
            continue

        process_file(filepath)
        count += 1

    print(f"Finished processing {count} file(s).")

if __name__ == "__main__":
    main()
