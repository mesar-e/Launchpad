import type { AppProject, Language } from '../types/portfolio';

export const APPS_BY_LANG: Record<Language, readonly AppProject[]> = {
  en: [
    {
      id: 'save-backup-manager',
      title: 'SaveBackupManager',
      description:
        'Windows desktop utility for backing up, organizing, and restoring PC game saves with offline auto-detection (15,000+ games), profile-based ZIP snapshots, and SHA-256 deduplication.',
      platform: 'Windows',
      status: 'Released',
      tags: ['.NET 10', 'Avalonia UI', 'C#', 'xUnit'],
      githubUrl: 'https://github.com/mesar-e/SaveBackupManager',
    },
  ],
  tr: [
    {
      id: 'save-backup-manager',
      title: 'SaveBackupManager',
      description:
        'Çevrimdışı oyun algılama (15.000+ oyun), profil tabanlı ZIP yedekleme ve SHA-256 tekilleştirme özellikleriyle PC oyun kayıt dosyalarını güvenle yedekleyip geri yükleyen Windows masaüstü aracı.',
      platform: 'Windows',
      status: 'Released',
      tags: ['.NET 10', 'Avalonia UI', 'C#', 'xUnit'],
      githubUrl: 'https://github.com/mesar-e/SaveBackupManager',
    },
  ],
};
