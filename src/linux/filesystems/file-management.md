# File management

Linux represents files, directories, devices, and many system interfaces
through a common file-oriented model. This chapter introduces everyday
navigation and file tools; consult their manual pages for complete options.

## On this page

<!-- toc -->

## Navigating directories

`pwd` prints the current working directory. `cd` changes the shell's working
directory, and `cd -` returns to the previous one. `~` refers to the current
user's home directory.

```sh
pwd
cd ~/Documents
cd -
ls -la
```

`ls` lists directory entries. Common options include `-a` to include hidden
names, `-l` for a detailed listing, `-t` to sort by modification time, and
`-i` to display inode numbers. A long listing includes file type and
permissions, link count, owner, group, size, modification time, and name.

Directories can be created with `mkdir`. `rmdir` removes empty directories.
Use `mkdir -p path/to/directory` to create missing parent directories as
well.

## Copying, moving, and removing files

`cp` copies files, `mv` moves or renames them, and `rm` removes directory
entries. Recursive options can affect many files, so confirm paths before
using them. Consider `cp -i` or `mv -i` when you want an interactive
overwrite prompt.

```sh
cp -i source.txt destination.txt
mv old-name.txt new-name.txt
mkdir -p archive
cp -r project archive/
```

`rm` does not normally move files to a desktop trash folder. Removed data
may be difficult or impossible to recover. Avoid running commands with
unreviewed paths or unnecessary privileges.

`rsync` can synchronize directories locally or over SSH. Its options and
trailing-slash behavior affect what is copied; preview a destructive
synchronization with `--dry-run` first:

```sh
rsync -av --dry-run source/ destination/
rsync -av source/ destination/
rsync -av source/ USER@HOST:/path/destination/
```

Use remote synchronization only with systems and accounts you are authorized
to access. `-a` enables archive behavior, while `-v` prints file names.
Compression with `-z` can help on slower links, but may not help on fast
networks or already-compressed files.

`touch FILE` creates an empty file if it does not exist, or updates its
timestamps if it does. `cat FILE` writes a file's contents to standard
output; use a pager such as `less` for long files.

## Links and inodes

An **inode** stores filesystem metadata about an object, such as ownership,
permissions, and timestamps. Directory entries associate names with inodes.
Several names can refer to the same inode through hard links. A symbolic
(soft) link is a separate filesystem object that stores a path to another
object.

```sh
ln existing-file another-name
ln -s /path/to/target shortcut
ls -li
```

Hard links generally cannot cross filesystem boundaries and are usually not
created for directories by ordinary users. A symbolic link can refer across
filesystems and can become dangling if its target is moved or removed.

## Default permissions and `umask`

The **umask** removes permission bits from the mode requested when a program
creates a file or directory. It does not simply subtract a decimal number
from fixed permissions. A common starting mode is `0666` for files and
`0777` for directories, with the umask masking bits; applications can also
request more restrictive modes.

```sh
umask
umask -S
```

The umask affects newly created objects in that process and its children. It
does not change permissions on existing files. Avoid setting a permissive
umask on multi-user systems.

## Archives and compression

An **archive** combines files and directory entries into one container.
Compression reduces the size of data but is a separate operation unless the
format combines both. `tar` is commonly used to create archives, and gzip is
often used to compress them:

```sh
tar -cvf project.tar project/
tar -tvf project.tar
tar -xvf project.tar
tar -czf project.tar.gz project/
tar -xzf project.tar.gz
```

The `c`, `t`, and `x` options create, list, and extract an archive;
`f` specifies its filename; and `z` selects gzip compression. Inspect
archives from untrusted sources before extracting them, and choose a safe
destination directory.

`gzip FILE` compresses a file, while `gzip -d FILE.gz` decompresses it.
ZIP archives combine archive and compression conventions and can be handled
with `zip` and `unzip`:

```sh
zip -r project.zip project/
unzip -l project.zip
unzip project.zip
```

## Disk usage

`df` reports space available on mounted filesystems. `du` estimates space
used by files in a directory tree. Their results differ because one reports
filesystem capacity and the other totals directory entries:

```sh
df -h
du -sh DIRECTORY
du -h --max-depth=1 DIRECTORY
lsblk
```

`-h` requests human-readable units. `lsblk` lists block devices and their
relationships; it does not report free space within a filesystem.

## Finding files

`find` walks a directory tree and tests each entry against criteria. Quote
wildcard patterns so the shell does not expand them before `find` receives
them:

```sh
find . -type f -name '*.c' -print
find . -type f -iname '*.jpg' -print
find . -type f -size +10M -print
find . -type f -mtime -7 -print
```

Common tests include `-type f` for regular files, `-type d` for directories,
`-name` or `-iname` for names, `-user` and `-group` for ownership, `-size`
for file size, and `-mtime` or `-mmin` for modification age. The meanings of
time values and size suffixes are documented in `man find`.

Use `-exec` to run a command on matched entries. The `{}` placeholder is
replaced with the current path, and the escaped semicolon ends the action:

```sh
find . -type f -name '*.log' -exec ls -l -- {} \;
```

Be cautious with commands that delete or modify matches. First run a
non-destructive query and review its output; use `-print` or a command's
preview option before changing files.

`locate` searches a database of paths and can be faster than walking the
filesystem, but its results may be stale or may omit paths not indexed.
Availability and database-update commands vary by distribution. Use `find`
when you need a current search or precise filesystem traversal.
