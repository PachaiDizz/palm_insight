"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from "react";

export type Locale = "en" | "ms";

const translations = {
  en: {
    // Navigation
    "nav.dashboard": "Dashboard",
    "nav.plantations": "Plantations",
    "nav.teams": "Teams",
    "nav.entries": "Entries",
    "nav.reports": "Reports",
    "nav.settings": "Settings",
    "nav.logout": "Logout",

    // Greetings
    "greeting.morning": "Good Morning",
    "greeting.afternoon": "Good Afternoon",
    "greeting.evening": "Good Evening",

    // Auth
    "auth.login": "Sign In",
    "auth.register": "Create Account",
    "auth.email": "Email",
    "auth.password": "Password",
    "auth.confirmPassword": "Confirm Password",
    "auth.name": "Full Name",
    "auth.forgotPassword": "Forgot password?",
    "auth.resetPassword": "Reset Password",
    "auth.resetSent": "Check your email for a password reset link.",
    "auth.noAccount": "Don't have an account?",
    "auth.hasAccount": "Already have an account?",
    "auth.registerSuccess": "Check your email to confirm your account.",
    "auth.confirmed": "Email confirmed! You can now sign in.",
    "auth.signInWith": "Sign in with",
    "auth.orContinueWith": "Or continue with",
    "auth.rememberMe": "Remember me",
    "auth.passwordMismatch": "Passwords do not match",

    // Dashboard
    "dashboard.monthlyOverview": "Monthly Overview",
    "dashboard.recentEntries": "Recent Entries",
    "dashboard.todaysPulse": "Today's Pulse",
    "dashboard.bunchesToday": "Bunches Today",
    "dashboard.tonsToday": "Tons Today",
    "dashboard.activeTeams": "Active Teams",

    // Team page
    "team.title": "Team Management",
    "team.selectBlock": "Select a block to manage team leaders.",
    "team.addLeader": "Add Leader",
    "team.addLeaderTitle": "Add Team Leader",
    "team.name": "Name",
    "team.phone": "Phone (optional)",
    "team.cancel": "Cancel",
    "team.add": "Add",
    "team.saving": "Saving...",
    "team.noPlantations": "No plantations set. Complete onboarding first.",
    "team.selectBlockLabel": "Select Block",
    "team.leaders": "leaders",
    "team.leader": "leader",
    "team.lastEntry": "Last entry:",
    "team.noEntries": "No entries yet",
    "team.noLeaders": "No team leaders for this block yet.",
    "team.addFirstLeader": "Add First Leader",
    "team.workersToday": "Workers today:",
    "team.backToBlocks": "Back to all blocks",
    "team.addEntry": "Add Entry",
    "team.viewDetails": "View Details",
    "team.bijiRelai": "Biji Relai",
    "team.totalWorkers": "Total Workers",
    "team.additional": "Additional",
    "team.totalLots": "Total Lots",
    "team.looseFruit": "Loose Fruit",
    "team.removeLeader": "Remove",
    "team.newEntry": "New Entry",
    "team.saved": "Saved",
    "team.closeEntryForm": "Close entry form",

    // Entry form
    "entry.workDay": "Work Day",
    "entry.noWork": "No Work",
    "entry.date": "Date",
    "entry.workers": "Workers",
    "entry.lot": "Lot",
    "entry.bunches": "Bunches",
    "entry.tons": "Tons",
    "entry.backlogs": "Backlogs",
    "entry.notes": "Notes",
    "entry.notesPlaceholder": "Any additional notes...",
    "entry.noWorkPlaceholder": "Reason for no work...",
    "entry.saveEntry": "Save Entry",
    "entry.filterByDate": "Filter by Date",
    "entry.clearFilter": "Clear",
    "entry.dateRange": "Date Range",
    "entry.from": "From",
    "entry.to": "To",
    "entry.selectDate": "Select date",

    // Detail view
    "detail.workingDays": "Working Days",
    "detail.totalBunches": "Total Bunches",
    "detail.totalTonnage": "Total Tonnage",
    "detail.totalBacklogs": "Total Backlogs",
    "detail.avgBunchesDay": "Avg Bunches/Day",
    "detail.avgTonsDay": "Avg Tons/Day",
    "detail.avgWorkersDay": "Avg Workers/Day",
    "detail.allEntries": "All Entries",
    "detail.noEntriesPeriod": "No entries found for this period.",
    "detail.entries": "entries",
    "detail.prevMonth": "Previous month",
    "detail.nextMonth": "Next month",
    "detail.clearDateRange": "Clear date range",
    "detail.editEntry": "Edit entry",
    "detail.deleteEntry": "Delete entry",

    // Status
    "status.work": "Work",
    "status.noWork": "No Work",

    // Actions
    "action.save": "Save",
    "action.delete": "Delete",
    "action.edit": "Edit",
    "action.cancel": "Cancel",
    "action.close": "Close",
    "action.confirm": "Confirm",
    "action.export": "Export",
    "action.import": "Import",
    "action.back": "Back",

    // Delete confirmations
    "confirm.deleteEntry": "Delete this entry? This action cannot be undone.",
    "confirm.deleteLeader": "Remove this team leader? This will also remove all their daily entries.",
    "confirm.deleteBijiRelai": "Delete this Biji Relai entry?",

    // Messages
    "msg.entrySaved": "Entry saved successfully!",
    "msg.entryUpdated": "Entry updated!",
    "msg.entryDeleted": "Entry deleted.",
    "msg.leaderAdded": "Team leader added!",
    "msg.leaderRemoved": "Leader removed.",
    "msg.bijiRelaiSaved": "Biji Relai saved!",
    "msg.bijiRelaiUpdated": "Biji Relai updated.",
    "msg.bijiRelaiDeleted": "Biji Relai entry deleted.",
    "msg.noTeamSelected": "No team leader selected.",
    "msg.failedSave": "Failed to save entry.",
    "msg.failedUpdate": "Failed to update entry.",
    "msg.failedAdd": "Failed to add leader.",

    // Daily entries page
    "entries.title": "Daily Entries",
    "entries.totalEntries": "Total Entries",
    "entries.workDays": "Work Days",
    "entries.noWorkDays": "No Work Days",
    "entries.totalBunches": "Total Bunches",
    "entries.totalTons": "Total Tons",
    "entries.backlogs": "Backlogs",
    "entries.noData": "No entries found.",
    "entries.exportCSV": "Export CSV",

    // Bulk operations
    "bulk.selected": "selected",
    "bulk.selectAll": "Select all",
    "bulk.deselectAll": "Deselect all",
    "bulk.deleteSelected": "Delete selected",
    "bulk.exportSelected": "Export selected",
    "bulk.confirmDelete": "Delete {count} entries? This action cannot be undone.",
    "bulk.deleted": "{count} entries deleted.",

    // Import
    "import.title": "Import Data",
    "import.description": "Upload a CSV file with daily entries",
    "import.selectFile": "Select CSV file",
    "import.preview": "Preview",
    "import.import": "Import {count} entries",
    "import.importing": "Importing...",
    "import.success": "Successfully imported {count} entries.",
    "import.error": "Import failed. Please check your file format.",
    "import.dragDrop": "Drag and drop a CSV file here, or click to browse",
    "import.format": "Expected format: Date, Leader, Block, Status, Workers, Bunches, Tons, Backlogs, Notes",
    "import.cancel": "Cancel",

    // Offline
    "offline.title": "You're Offline",
    "offline.message": "Changes will sync when you're back online.",
    "offline.pending": "{count} changes pending sync",
    "offline.syncing": "Syncing changes...",
    "offline.synced": "All changes synced!",
    "offline.retry": "Retry",

    // Settings
    "settings.title": "Settings",
    "settings.language": "Language",
    "settings.english": "English",
    "settings.malay": "Bahasa Melayu",
    "settings.appearance": "Appearance",
    "settings.theme": "Theme",
    "settings.darkMode": "Dark mode",
    "settings.lightMode": "Light mode",
    "settings.dataManagement": "Data Management",
    "settings.exportData": "Export Data",
    "settings.importData": "Import Data",
    "settings.backupData": "Backup Data",
    "settings.restoreData": "Restore Data",
    "settings.dangerZone": "Danger Zone",
    "settings.deleteAllData": "Delete All Data",
    "settings.account": "Account",
    "settings.displayName": "Display Name",
    "settings.changePassword": "Change Password",
    "settings.notifications": "Notifications",

    // Plantations
    "plantations.title": "Plantations",
    "plantations.addPlantation": "Add Plantation",
    "plantations.noPlantations": "No plantations yet. Add your first plantation to get started.",
    "plantations.rancangan": "Rancangan",
    "plantations.peringkat": "Peringkat",
    "plantations.block": "Block",
    "plantations.area": "Area (hectares)",
    "plantations.leaders": "leaders",

    // Reports
    "reports.title": "Reports",
    "reports.monthlyReport": "Monthly Report",

    // Biji Relai
    "bijiRelai.title": "Biji Relai",
    "bijiRelai.seedTonnage": "Seed Tonnage",
    "bijiRelai.history": "Biji Relai History",
    "bijiRelai.cumulative": "Cumulative",
    "bijiRelai.description": "Palm seed tonnage collected per block",
    "bijiRelai.entries": "entries",
    "bijiRelai.noEntries": "No Biji Relai entries for this month.",

    // Edit modal
    "edit.title": "Edit Entry",
    "edit.workers": "Workers",
    "edit.lot": "Lot",
    "edit.bunches": "Bunches",
    "edit.tons": "Tons",
    "edit.backlogs": "Backlogs",
    "edit.notes": "Notes",
    "edit.notesPlaceholder": "Add notes...",
    "edit.saveChanges": "Save Changes",
    "edit.transportNote": "Transport may still bring fruit even when workers are off.",

    // Export modal
    "export.title": "Export Harvesting Monthly",
    "export.description": "Generate Excel report",
    "export.plantation": "Plantation",
    "export.block": "Block",
    "export.month": "Month",
    "export.year": "Year",
    "export.exporting": "Exporting...",

    // Map
    "nav.map": "Map",
    "map.title": "Field Map",
    "map.subtitle": "Monitor team working locations in real-time",
    "map.allBlocks": "All Blocks",
    "map.today": "Today",
    "map.allTeams": "All Teams",
    "map.teamList": "Team List",
    "map.noLocation": "No location data",
    "map.noEntries": "No entries with coordinates for this period",
    "map.workTeams": "Work Teams",
    "map.noWorkTeams": "No Work",
    "map.location": "Location",
    "map.enterCoords": "Enter the GPS coordinates of today's working lot",
    "map.latitude": "Latitude",
    "map.longitude": "Longitude",
    "map.lotLabel": "Lot Label",
    "map.lotLabelPlaceholder": "e.g. Lot 3A",
    "map.locationOptional": "LOCATION (OPTIONAL)",
    "map.useMyLocation": "Use My Location",
    "map.flyTo": "Show on Map",

    // Dashboard - additional
    "dashboard.currentPlantation": "Current Plantation",
    "dashboard.liveHarvestSignal": "Live harvest signal",
    "dashboard.totalBunches": "Total Bunches",
    "dashboard.teamsActive": "Teams Active",
    "dashboard.noHarvestData": "No harvest data logged for {month} {year}.",
    "dashboard.goToTeams": "Go to Teams to record entries.",
    "dashboard.goToTeamsBtn": "Go to Teams",
    "dashboard.monthlyTrend": "Monthly Trend",
    "dashboard.bunches": "Bunches",
    "dashboard.tons": "Tons",
    "dashboard.quickActions": "Quick Actions",
    "dashboard.viewTeams": "View Teams",
    "dashboard.viewReports": "View Reports",
    "dashboard.open": "Open →",
    "dashboard.analyticsProductivity": "Analytics & productivity",
    "dashboard.noEntriesMonth": "No entries for {month} {year} — go to Teams to add one.",
    "dashboard.roleBadge": "Palm Plantation Manager",
    "dashboard.allBlocks": "All Blocks",
    "dashboard.combinedBlocks": "Combined {count} blocks",
    "dashboard.blockLabel": "Block {block}",
    "dashboard.peringkat": "Peringkat {level}",
    "dashboard.transported": "Transported",
    "dashboard.backlogs": "Backlogs",
    "dashboard.teamLeaderAssigned": "{count} team leader assigned",
    "dashboard.teamLeadersAssigned": "{count} team leaders assigned",
    "dashboard.welcomeTitle": "Welcome to PalmInsight",
    "dashboard.welcomeBody": "Let's get your plantation set up. You haven't added any plantation yet. Start by registering your first plantation block, then add your team leaders.",
    "dashboard.addFirstPlantation": "Add Your First Plantation",

    // Plantations - additional
    "plantations.addPlantationBtn": "Add Plantation",
    "plantations.basicInformation": "Basic Information",
    "plantations.managementDetails": "Management Details",
    "plantations.areaInformation": "Area Information",
    "plantations.teamLeaders": "Team Leaders",
    "plantations.add": "Add",
    "plantations.atLeastOneLeader": "At least 1 team leader is required.",
    "plantations.cancel": "Cancel",

    // Settings - additional
    "settings.email": "Email",
    "settings.updatePassword": "Update your password",
    "settings.newPassword": "New Password",
    "settings.confirmPassword": "Confirm Password",
    "settings.updating": "Updating...",
    "settings.updatePasswordBtn": "Update Password",
    "settings.browserPushNotifications": "Browser Push Notifications",
    "settings.blocked": "Blocked",
    "settings.downloadAllData": "Download all data as JSON",
    "settings.exportHarvestingMonthly": "Export Harvesting Monthly",
    "settings.generateExcelReport": "Generate Excel report in harvesting format",
    "settings.restoreDataDesc": "Import data from a backup file",
    "settings.permanentlyDeleteAll": "Permanently delete all data",

    // Auth - additional
    "auth.tagline": "Plantation Tracker",
    "auth.welcomeBack": "Welcome back",
    "auth.signInSubtitle": "Sign in to manage your plantations",
    "auth.enterPassword": "Enter your password",
    "auth.createStrongPassword": "Create a strong password",
    "auth.confirmYourPassword": "Confirm your password",
    "auth.signInBtn": "Sign in",
    "auth.signInWithGoogle": "Sign in with Google",
    "auth.continueWithGoogle": "Continue with Google",
    "auth.createAccountTitle": "Create account",
    "auth.createAccountBtn": "Create account",
    "auth.confirmSentTo": "We sent a confirmation link to:",
    "auth.confirmInstructions": "Click the link in the email to activate your account, then come back to sign in. Check your spam folder if you don't see it.",
    "auth.backToSignIn": "Back to sign in",
    "auth.errGoogle": "Failed to sign in with Google. Please try again.",
    "auth.errEnterEmail": "Enter your email above to reset your password.",

    // Guided tour
    "tour.welcomeTitle": "Welcome to PalmInsight!",
    "tour.welcomeBody": "Your plantation productivity tracker is ready.\nHere's a quick tour to help you get started.",
    "tour.dashboardTitle": "Your Dashboard",
    "tour.dashboardBody": "See today's harvest overview, total bunches, tonnage and active teams — all at a glance.",
    "tour.teamsTitle": "Manage Your Teams",
    "tour.teamsBody": "Go to Teams → select your block → choose a team leader → log their daily harvest data.\nKeep every leader's records separate and organised.",
    "tour.trackTitle": "Track Performance",
    "tour.trackBody": "View monthly production trends, filter by date range, and export reports for management meetings.\n\nYou're all set — let's grow!",
    "tour.back": "Back",
    "tour.next": "Next",
    "tour.getStarted": "Get Started →",
    "tour.close": "Close tour",
    "tour.goToStep": "Go to step {step}",

    // Common
    "common.loading": "Loading...",
    "common.date": "Date",
    "common.leader": "Leader",
    "common.block": "Block",
    "common.status": "Status",
    "common.workers": "Workers",
    "common.bunches": "Bunches",
    "common.tons": "Tons",
    "common.backlogs": "Backlogs",
    "common.allPlantations": "All Plantations",
    "common.select": "Select",
    "common.deselect": "Deselect",
    "common.actions": "Actions",

    // Page subtitles & misc
    "entries.subtitle": "View and export all harvest entries",
    "reports.subtitle": "Track harvest performance and export reports",
    "reports.exportMonthly": "Export Monthly",
    "reports.export": "Export",
    "settings.subtitle": "Manage your account and data",
    "settings.installApp": "Install App",
    "settings.installDesc": "Add PalmInsight to your home screen for quick, offline access.",
    "settings.installBtn": "Install PalmInsight",
    "settings.installing": "Installing...",
    "settings.installed": "App installed",
    "settings.iosInstallHint": "Tap the Share button in Safari, then choose \u201cAdd to Home Screen\u201d.",
    "settings.installUnavailable": "Open this site in Chrome or Safari on your phone to install it.",
    "plantations.leaderName": "Leader name",
    "plantations.editPlantation": "Edit Plantation",
    "plantations.addLeaderRequired": "Add at least 1 team leader before saving.",
    "plantations.updated": "Plantation updated!",
    "plantations.created": "Plantation created with {count} team leader(s)!",
    "plantations.deleteConfirm": "Delete this plantation and all its team leaders?",
    "plantations.genericError": "Something went wrong.",
    "action.update": "Update",
  },
  ms: {
    // Navigation
    "nav.dashboard": "Papan Pemuka",
    "nav.plantations": "Ladang",
    "nav.teams": "Pasukan",
    "nav.entries": "Entri",
    "nav.reports": "Laporan",
    "nav.settings": "Tetapan",
    "nav.logout": "Log Keluar",

    // Greetings
    "greeting.morning": "Selamat Pagi",
    "greeting.afternoon": "Selamat Petang",
    "greeting.evening": "Selamat Malam",

    // Auth
    "auth.login": "Log Masuk",
    "auth.register": "Cipta Akaun",
    "auth.email": "Emel",
    "auth.password": "Kata Laluan",
    "auth.confirmPassword": "Sahkan Kata Laluan",
    "auth.name": "Nama Penuh",
    "auth.forgotPassword": "Lupa kata laluan?",
    "auth.resetPassword": "Tetapkan Semula Kata Laluan",
    "auth.resetSent": "Semak emel anda untuk pautan tetapan semula kata laluan.",
    "auth.noAccount": "Tiada akaun?",
    "auth.hasAccount": "Sudah mempunyai akaun?",
    "auth.registerSuccess": "Semak emel anda untuk mengesahkan akaun.",
    "auth.confirmed": "Emel disahkan! Anda boleh log masuk sekarang.",
    "auth.signInWith": "Log masuk dengan",
    "auth.orContinueWith": "Atau teruskan dengan",
    "auth.rememberMe": "Ingat saya",
    "auth.passwordMismatch": "Kata laluan tidak sepadan",

    // Dashboard
    "dashboard.monthlyOverview": "Ringkasan Bulanan",
    "dashboard.recentEntries": "Entri Terkini",
    "dashboard.todaysPulse": "Nadi Hari Ini",
    "dashboard.bunchesToday": "Tandan Hari Ini",
    "dashboard.tonsToday": "Tan Hari Ini",
    "dashboard.activeTeams": "Pasukan Aktif",

    // Team page
    "team.title": "Pengurusan Pasukan",
    "team.selectBlock": "Pilih blok untuk mengurus ketua pasukan.",
    "team.addLeader": "Tambah Ketua",
    "team.addLeaderTitle": "Tambah Ketua Pasukan",
    "team.name": "Nama",
    "team.phone": "Telefon (pilihan)",
    "team.cancel": "Batal",
    "team.add": "Tambah",
    "team.saving": "Menyimpan...",
    "team.noPlantations": "Tiada ladang ditetapkan. Siapkan pemasangan dahulu.",
    "team.selectBlockLabel": "Pilih Blok",
    "team.leaders": "ketua",
    "team.leader": "ketua",
    "team.lastEntry": "Entri terakhir:",
    "team.noEntries": "Belum ada entri",
    "team.noLeaders": "Tiada ketua pasukan untuk blok ini lagi.",
    "team.addFirstLeader": "Tambah Ketua Pertama",
    "team.workersToday": "Pekerja hari ini:",
    "team.backToBlocks": "Kembali ke semua blok",
    "team.addEntry": "Tambah Entri",
    "team.viewDetails": "Lihat Butiran",
    "team.bijiRelai": "Biji Relai",
    "team.totalWorkers": "Jumlah Pekerja",
    "team.additional": "Tambahan",
    "team.totalLots": "Jumlah Lot",
    "team.looseFruit": "Buah Longgar",
    "team.removeLeader": "Buang",
    "team.newEntry": "Entri Baru",
    "team.saved": "Disimpan",
    "team.closeEntryForm": "Tutup borang entri",

    // Entry form
    "entry.workDay": "Hari Bekerja",
    "entry.noWork": "Tidak Bekerja",
    "entry.date": "Tarikh",
    "entry.workers": "Pekerja",
    "entry.lot": "Lot",
    "entry.bunches": "Tandan",
    "entry.tons": "Tan",
    "entry.backlogs": "Tunggakan",
    "entry.notes": "Nota",
    "entry.notesPlaceholder": "Nota tambahan...",
    "entry.noWorkPlaceholder": "Sebab tidak bekerja...",
    "entry.saveEntry": "Simpan Entri",
    "entry.filterByDate": "Tapis mengikut Tarikh",
    "entry.clearFilter": "Padam",
    "entry.dateRange": "Julat Tarikh",
    "entry.from": "Dari",
    "entry.to": "Ke",
    "entry.selectDate": "Pilih tarikh",

    // Detail view
    "detail.workingDays": "Hari Bekerja",
    "detail.totalBunches": "Jumlah Tandan",
    "detail.totalTonnage": "Jumlah Tan",
    "detail.totalBacklogs": "Jumlah Tunggakan",
    "detail.avgBunchesDay": "Purata Tandan/Hari",
    "detail.avgTonsDay": "Purata Tan/Hari",
    "detail.avgWorkersDay": "Purata Pekerja/Hari",
    "detail.allEntries": "Semua Entri",
    "detail.noEntriesPeriod": "Tiada entri ditemui untuk tempoh ini.",
    "detail.entries": "entri",
    "detail.prevMonth": "Bulan sebelumnya",
    "detail.nextMonth": "Bulan seterusnya",
    "detail.clearDateRange": "Padam julat tarikh",
    "detail.editEntry": "Edit entri",
    "detail.deleteEntry": "Padam entri",

    // Status
    "status.work": "Bekerja",
    "status.noWork": "Tidak Bekerja",

    // Actions
    "action.save": "Simpan",
    "action.delete": "Padam",
    "action.edit": "Edit",
    "action.cancel": "Batal",
    "action.close": "Tutup",
    "action.confirm": "Sahkan",
    "action.export": "Eksport",
    "action.import": "Import",
    "action.back": "Kembali",

    // Delete confirmations
    "confirm.deleteEntry": "Padam entri ini? Tindakan ini tidak boleh dibatalkan.",
    "confirm.deleteLeader": "Buang ketua pasukan ini? Ini akan membuang semua entri harian mereka.",
    "confirm.deleteBijiRelai": "Padam entri Biji Relai ini?",

    // Messages
    "msg.entrySaved": "Entri berjaya disimpan!",
    "msg.entryUpdated": "Entri dikemas kini!",
    "msg.entryDeleted": "Entri dipadam.",
    "msg.leaderAdded": "Ketua pasukan ditambah!",
    "msg.leaderRemoved": "Ketua dibuang.",
    "msg.bijiRelaiSaved": "Biji Relai disimpan!",
    "msg.bijiRelaiUpdated": "Biji Relai dikemas kini.",
    "msg.bijiRelaiDeleted": "Entri Biji Relai dipadam.",
    "msg.noTeamSelected": "Tiada ketua pasukan dipilih.",
    "msg.failedSave": "Gagal menyimpan entri.",
    "msg.failedUpdate": "Gagal mengemas kini entri.",
    "msg.failedAdd": "Gagal menambah ketua.",

    // Daily entries page
    "entries.title": "Entri Harian",
    "entries.totalEntries": "Jumlah Entri",
    "entries.workDays": "Hari Bekerja",
    "entries.noWorkDays": "Hari Tidak Bekerja",
    "entries.totalBunches": "Jumlah Tandan",
    "entries.totalTons": "Jumlah Tan",
    "entries.backlogs": "Tunggakan",
    "entries.noData": "Tiada entri ditemui.",
    "entries.exportCSV": "Eksport CSV",

    // Bulk operations
    "bulk.selected": "dipilih",
    "bulk.selectAll": "Pilih semua",
    "bulk.deselectAll": "Nyahpilih semua",
    "bulk.deleteSelected": "Padam dipilih",
    "bulk.exportSelected": "Eksport dipilih",
    "bulk.confirmDelete": "Padam {count} entri? Tindakan ini tidak boleh dibatalkan.",
    "bulk.deleted": "{count} entri dipadam.",

    // Import
    "import.title": "Import Data",
    "import.description": "Muat naik fail CSV dengan entri harian",
    "import.selectFile": "Pilih fail CSV",
    "import.preview": "Pratonton",
    "import.import": "Import {count} entri",
    "import.importing": "Mengimport...",
    "import.success": "Berjaya mengimport {count} entri.",
    "import.error": "Import gagal. Sila semak format fail anda.",
    "import.dragDrop": "Seret dan lepas fail CSV di sini, atau klik untuk melihat",
    "import.format": "Format jangkaan: Tarikh, Ketua, Blok, Status, Pekerja, Tandan, Tan, Tunggakan, Nota",
    "import.cancel": "Batal",

    // Offline
    "offline.title": "Anda Secara Offline",
    "offline.message": "Perubahan akan disegerakkan apabila anda kembali dalam talian.",
    "offline.pending": "{count} perubahan menunggu penyegerakan",
    "offline.syncing": "Menyegerakkan perubahan...",
    "offline.synced": "Semua perubahan disegerakkan!",
    "offline.retry": "Cuba Semula",

    // Settings
    "settings.title": "Tetapan",
    "settings.language": "Bahasa",
    "settings.english": "English",
    "settings.malay": "Bahasa Melayu",
    "settings.appearance": "Penampilan",
    "settings.theme": "Tema",
    "settings.darkMode": "Mod gelap",
    "settings.lightMode": "Mod terang",
    "settings.dataManagement": "Pengurusan Data",
    "settings.exportData": "Eksport Data",
    "settings.importData": "Import Data",
    "settings.backupData": "Sandaran Data",
    "settings.restoreData": "Pulihkan Data",
    "settings.dangerZone": "Zon Bahaya",
    "settings.deleteAllData": "Padam Semua Data",
    "settings.account": "Akaun",
    "settings.displayName": "Nama Paparan",
    "settings.changePassword": "Tukar Kata Laluan",
    "settings.notifications": "Pemberitahuan",

    // Plantations
    "plantations.title": "Ladang",
    "plantations.addPlantation": "Tambah Ladang",
    "plantations.noPlantations": "Tiada ladang lagi. Tambah ladang pertama anda untuk bermula.",
    "plantations.rancangan": "Rancangan",
    "plantations.peringkat": "Peringkat",
    "plantations.block": "Blok",
    "plantations.area": "Luas (hektar)",
    "plantations.leaders": "ketua",

    // Reports
    "reports.title": "Laporan",
    "reports.monthlyReport": "Laporan Bulanan",

    // Biji Relai
    "bijiRelai.title": "Biji Relai",
    "bijiRelai.seedTonnage": "Tan Benih",
    "bijiRelai.history": "Sejarah Biji Relai",
    "bijiRelai.cumulative": "Kumulatif",
    "bijiRelai.description": "Tan benih sawit dikutip mengikut blok",
    "bijiRelai.entries": "entri",
    "bijiRelai.noEntries": "Tiada entri Biji Relai untuk bulan ini.",

    // Edit modal
    "edit.title": "Edit Entri",
    "edit.workers": "Pekerja",
    "edit.lot": "Lot",
    "edit.bunches": "Tandan",
    "edit.tons": "Tan",
    "edit.backlogs": "Tunggakan",
    "edit.notes": "Nota",
    "edit.notesPlaceholder": "Tambah nota...",
    "edit.saveChanges": "Simpan Perubahan",
    "edit.transportNote": "Pengangkutan masih boleh membawa buah walaupun pekerja cuti.",

    // Export modal
    "export.title": "Eksport Tuai Bulanan",
    "export.description": "Hasilkan laporan Excel",
    "export.plantation": "Ladang",
    "export.block": "Blok",
    "export.month": "Bulan",
    "export.year": "Tahun",
    "export.exporting": "Mengeksport...",

    // Map
    "nav.map": "Peta",
    "map.title": "Peta Lapangan",
    "map.subtitle": "Pantau lokasi kerja pasukan secara masa nyata",
    "map.allBlocks": "Semua Blok",
    "map.today": "Hari Ini",
    "map.allTeams": "Semua Pasukan",
    "map.teamList": "Senarai Pasukan",
    "map.noLocation": "Tiada data lokasi",
    "map.noEntries": "Tiada entri dengan koordinat untuk tempoh ini",
    "map.workTeams": "Pasukan Bekerja",
    "map.noWorkTeams": "Tidak Bekerja",
    "map.location": "Lokasi",
    "map.enterCoords": "Masukkan koordinat GPS lot kerja hari ini",
    "map.latitude": "Latitud",
    "map.longitude": "Longitud",
    "map.lotLabel": "Label Lot",
    "map.lotLabelPlaceholder": "cth. Lot 3A",
    "map.locationOptional": "LOKASI (PILIHAN)",
    "map.useMyLocation": "Gunakan Lokasi Saya",
    "map.flyTo": "Tunjukkan di Peta",

    // Dashboard - additional
    "dashboard.currentPlantation": "Ladang Semasa",
    "dashboard.liveHarvestSignal": "Isyarat tuai langsung",
    "dashboard.totalBunches": "Jumlah Tandan",
    "dashboard.teamsActive": "Pasukan Aktif",
    "dashboard.noHarvestData": "Tiada data tuai untuk {month} {year}.",
    "dashboard.goToTeams": "Pergi ke Pasukan untuk mencatat entri.",
    "dashboard.goToTeamsBtn": "Pergi ke Pasukan",
    "dashboard.monthlyTrend": "Trend Bulanan",
    "dashboard.bunches": "Tandan",
    "dashboard.tons": "Tan",
    "dashboard.quickActions": "Tindakan Pantas",
    "dashboard.viewTeams": "Lihat Pasukan",
    "dashboard.viewReports": "Lihat Laporan",
    "dashboard.open": "Buka →",
    "dashboard.analyticsProductivity": "Analitik & produktiviti",
    "dashboard.noEntriesMonth": "Tiada entri untuk {month} {year} — pergi ke Pasukan untuk menambah.",
    "dashboard.roleBadge": "Pengurus Ladang Sawit",
    "dashboard.allBlocks": "Semua Blok",
    "dashboard.combinedBlocks": "Gabungan {count} blok",
    "dashboard.blockLabel": "Blok {block}",
    "dashboard.peringkat": "Peringkat {level}",
    "dashboard.transported": "Diangkut",
    "dashboard.backlogs": "Tunggakan",
    "dashboard.teamLeaderAssigned": "{count} ketua pasukan ditugaskan",
    "dashboard.teamLeadersAssigned": "{count} ketua pasukan ditugaskan",
    "dashboard.welcomeTitle": "Selamat Datang ke PalmInsight",
    "dashboard.welcomeBody": "Mari sediakan ladang anda. Anda belum menambah sebarang ladang lagi. Mulakan dengan mendaftar blok ladang pertama anda, kemudian tambah ketua pasukan anda.",
    "dashboard.addFirstPlantation": "Tambah Ladang Pertama Anda",

    // Plantations - additional
    "plantations.addPlantationBtn": "Tambah Ladang",
    "plantations.basicInformation": "Maklumat Asas",
    "plantations.managementDetails": "Butiran Pengurusan",
    "plantations.areaInformation": "Maklumat Kawasan",
    "plantations.teamLeaders": "Ketua Pasukan",
    "plantations.add": "Tambah",
    "plantations.atLeastOneLeader": "Sekurang-kurangnya 1 ketua pasukan diperlukan.",
    "plantations.cancel": "Batal",

    // Settings - additional
    "settings.email": "Emel",
    "settings.updatePassword": "Kemas kini kata laluan anda",
    "settings.newPassword": "Kata Laluan Baru",
    "settings.confirmPassword": "Sahkan Kata Laluan",
    "settings.updating": "Mengemas kini...",
    "settings.updatePasswordBtn": "Kemas Kini Kata Laluan",
    "settings.browserPushNotifications": "Pemberitahuan Push Pelayar",
    "settings.blocked": "Disekat",
    "settings.downloadAllData": "Muat turun semua data sebagai JSON",
    "settings.exportHarvestingMonthly": "Eksport Tuai Bulanan",
    "settings.generateExcelReport": "Hasilkan laporan Excel dalam format tuai",
    "settings.restoreDataDesc": "Import data dari fail sandaran",
    "settings.permanentlyDeleteAll": "Padam semua data secara kekal",

    // Auth - additional
    "auth.tagline": "Penjejak Ladang",
    "auth.welcomeBack": "Selamat kembali",
    "auth.signInSubtitle": "Log masuk untuk mengurus ladang anda",
    "auth.enterPassword": "Masukkan kata laluan anda",
    "auth.createStrongPassword": "Cipta kata laluan yang kukuh",
    "auth.confirmYourPassword": "Sahkan kata laluan anda",
    "auth.signInBtn": "Log Masuk",
    "auth.signInWithGoogle": "Log masuk dengan Google",
    "auth.continueWithGoogle": "Teruskan dengan Google",
    "auth.createAccountTitle": "Cipta akaun",
    "auth.createAccountBtn": "Cipta akaun",
    "auth.confirmSentTo": "Kami telah menghantar pautan pengesahan ke:",
    "auth.confirmInstructions": "Klik pautan dalam emel untuk mengaktifkan akaun anda, kemudian kembali untuk log masuk. Semak folder spam jika anda tidak melihatnya.",
    "auth.backToSignIn": "Kembali ke log masuk",
    "auth.errGoogle": "Gagal log masuk dengan Google. Sila cuba lagi.",
    "auth.errEnterEmail": "Masukkan emel anda di atas untuk menetapkan semula kata laluan.",

    // Guided tour
    "tour.welcomeTitle": "Selamat Datang ke PalmInsight!",
    "tour.welcomeBody": "Penjejak produktiviti ladang anda sudah sedia.\nIni panduan pantas untuk membantu anda bermula.",
    "tour.dashboardTitle": "Papan Pemuka Anda",
    "tour.dashboardBody": "Lihat ringkasan tuai hari ini, jumlah tandan, tan dan pasukan aktif — semuanya sekilas pandang.",
    "tour.teamsTitle": "Urus Pasukan Anda",
    "tour.teamsBody": "Pergi ke Pasukan → pilih blok anda → pilih ketua pasukan → catat data tuai harian mereka.\nSimpan rekod setiap ketua secara berasingan dan teratur.",
    "tour.trackTitle": "Jejak Prestasi",
    "tour.trackBody": "Lihat trend pengeluaran bulanan, tapis mengikut julat tarikh, dan eksport laporan untuk mesyuarat pengurusan.\n\nAnda sudah bersedia — mari maju!",
    "tour.back": "Kembali",
    "tour.next": "Seterusnya",
    "tour.getStarted": "Mula Sekarang →",
    "tour.close": "Tutup panduan",
    "tour.goToStep": "Pergi ke langkah {step}",

    // Common
    "common.loading": "Memuatkan...",
    "common.date": "Tarikh",
    "common.leader": "Ketua",
    "common.block": "Blok",
    "common.status": "Status",
    "common.workers": "Pekerja",
    "common.bunches": "Tandan",
    "common.tons": "Tan",
    "common.backlogs": "Tunggakan",
    "common.allPlantations": "Semua Ladang",
    "common.select": "Pilih",
    "common.deselect": "Nyahpilih",
    "common.actions": "Tindakan",

    // Page subtitles & misc
    "entries.subtitle": "Lihat dan eksport semua entri tuai",
    "reports.subtitle": "Jejak prestasi tuai dan eksport laporan",
    "reports.exportMonthly": "Eksport Bulanan",
    "reports.export": "Eksport",
    "settings.subtitle": "Urus akaun dan data anda",
    "settings.installApp": "Pasang Aplikasi",
    "settings.installDesc": "Tambah PalmInsight ke skrin utama untuk akses pantas, luar talian.",
    "settings.installBtn": "Pasang PalmInsight",
    "settings.installing": "Memasang...",
    "settings.installed": "Aplikasi dipasang",
    "settings.iosInstallHint": "Ketik butang Kongsi dalam Safari, kemudian pilih \u201cTambah ke Skrin Utama\u201d.",
    "settings.installUnavailable": "Buka laman ini dalam Chrome atau Safari pada telefon anda untuk memasangnya.",
    "plantations.leaderName": "Nama ketua",
    "plantations.editPlantation": "Edit Ladang",
    "plantations.addLeaderRequired": "Tambah sekurang-kurangnya 1 ketua pasukan sebelum menyimpan.",
    "plantations.updated": "Ladang dikemas kini!",
    "plantations.created": "Ladang dicipta dengan {count} ketua pasukan!",
    "plantations.deleteConfirm": "Padam ladang ini dan semua ketua pasukannya?",
    "plantations.genericError": "Sesuatu tidak kena.",
    "action.update": "Kemas kini",
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

interface I18nContextType {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey, params?: Record<string, string | number>) => string;
}

const I18nContext = createContext<I18nContextType | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("palm-insight-locale") as Locale) || "en";
    }
    return "en";
  });

  const setLocale = useCallback((newLocale: Locale) => {
    setLocaleState(newLocale);
    localStorage.setItem("palm-insight-locale", newLocale);
    document.documentElement.lang = newLocale === "ms" ? "ms" : "en";
  }, []);

  const t = useCallback(
    (key: TranslationKey, params?: Record<string, string | number>): string => {
      let text: string = translations[locale]?.[key] ?? translations.en[key] ?? key;
      if (params) {
        Object.entries(params).forEach(([k, v]) => {
          text = text.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
        });
      }
      return text;
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
