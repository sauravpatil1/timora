# Local database

Version 1 creates dreams, lists, members, entries and preferences. The composite primary key in members prevents duplicate membership. Entries optionally reference a unique dream. The presence of that entry represents completion everywhere the dream appears. The chronological index orders entries by day and ID.

Version 2 adds list target type and value and creates steps with a foreign key and index on the owning dream. Existing lists migrate to lifetime targets. Each migration and its user_version update share one transaction.

Version 3 stores photo references and nullable metadata, scan progress and daily entry associations. A unique day associates each group with at most one timeline entry. Deleting the entry retains the association with a null reference to respect the deletion on later scans. Version 4 indexes the cover-image lookup and coordinate groups.

Version 5 adds an ordered array of attachment references to each entry, experience and bucket list. Each reference has a local URI, display name and type. iOS document references also include a security-scoped bookmark for reopening the file. The first photo is the cover. Completion snapshots the experience’s references into its achievement. Removing an attachment or an entry leaves the source file untouched.
