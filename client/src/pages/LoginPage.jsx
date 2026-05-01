import styles from './LoginPage.module.css';
import { Github, GitBranch, BarChart2, Activity } from 'lucide-react';

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = '/api/auth/github';
  };

  return (
    <div className={styles.page}>
      {/* Background grid */}
      <div className={styles.grid} />

      {/* Floating decorations */}
      <div className={styles.orb1} />
      <div className={styles.orb2} />

      <div className={styles.container}>
        {/* Left: Brand */}
        <div className={styles.left}>
          <div className={styles.logoRow}>
            <Github size={28} className={styles.logoIcon} />
            <span className={styles.logoText}>OSS<span>Tracker</span></span>
          </div>

          <h1 className={styles.headline}>
            Track every<br />
            <span>contribution</span><br />
            you make.
          </h1>

          <p className={styles.sub}>
            A centralized dashboard to monitor your commits, pull requests,
            issues and activity across all open-source repositories.
          </p>

          <div className={styles.features}>
            {[
              { icon: GitBranch, label: 'Multi-repo tracking' },
              { icon: BarChart2, label: 'Visual analytics' },
              { icon: Activity, label: 'Activity timeline' },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className={styles.feature}>
                <Icon size={14} />
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Login card */}
        <div className={styles.card}>
          <div className={styles.cardBadge}>Secure OAuth 2.0</div>
          <h2 className={styles.cardTitle}>Sign in to continue</h2>
          <p className={styles.cardSub}>
            Connect your GitHub account to start tracking your open-source journey.
          </p>

          <button className={styles.githubBtn} onClick={handleLogin}>
            <Github size={18} />
            <span>Continue with GitHub</span>
          </button>

          <p className={styles.disclaimer}>
            We only read your public contribution data.<br />
            We never push, delete or modify your repositories.
          </p>

          <div className={styles.statsRow}>
            {[
              { val: 'MERN', label: 'Stack' },
              { val: 'OAuth', label: 'Auth' },
              { val: 'REST', label: 'API' },
            ].map(({ val, label }) => (
              <div key={label} className={styles.statPill}>
                <span className={styles.statVal}>{val}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
