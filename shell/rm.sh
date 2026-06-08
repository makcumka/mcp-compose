#!/bin/sh
TRASH_DIR="/workspace/.trash"
mkdir -p "$TRASH_DIR"

exit_code=0

for arg in "$@"; do
  # Skip flags
  case "$arg" in
    -*) continue ;;
  esac

  # Ensure the target exists (files, directories, or symlinks)
  if [ -e "$arg" ] || [ -L "$arg" ]; then
    base=$(basename "$arg")
    timestamp=$(date +%Y%m%d_%H%M%S)
    dest="$TRASH_DIR/${base}_${timestamp}"
    
    if mv "$arg" "$dest" 2>/dev/null; then
      echo "rm: moved '$arg' to trash bin"
    else
      echo "rm: failed to move '$arg' to trash" >&2
      exit_code=1
    fi
  else
    echo "rm: cannot remove '$arg': No such file or directory" >&2
    exit_code=1
  fi
done

exit $exit_code
