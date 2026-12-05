# Local database

Version 1 creates dreams, lists, members, entries and preferences. The composite primary key in members prevents duplicate membership. Entries optionally reference a unique dream. The presence of that entry represents completion everywhere the dream appears. The chronological index orders entries by day and ID.

Version 2 adds list target type and value and creates steps with a foreign key and index on the owning dream. Existing lists migrate to lifetime targets. Each migration and its user_version update share one transaction.
