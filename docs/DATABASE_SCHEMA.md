# Local database

Version 1 creates dreams, lists, members, entries and preferences. The composite primary key in members prevents duplicate membership. Entries optionally reference a unique dream. The presence of that entry represents completion everywhere the dream appears. The chronological index orders entries by day and ID.

Version 2 adds list target type and value and creates steps with a foreign key and index on the owning dream. Existing lists migrate to lifetime targets. Each migration and its user_version update share one transaction.

Version 3 stores photo references and nullable metadata, scan progress and daily entry associations. A unique day associates each group with at most one timeline entry. Deleting the entry retains the association with a null reference to respect the deletion on later scans. Version 4 indexes the cover-image lookup and coordinate groups.
