# Local privacy

The current app stores text in the OS application sandbox in a regular SQLite database. It requests no gallery, notification or location access. Sharing opens the platform share sheet with the chosen entry’s title and notes. Android disables application backup in the manifest. iOS backup exclusion, encrypted storage, biometric locking and portable restore require release review. The app includes no backend or registration flow.
