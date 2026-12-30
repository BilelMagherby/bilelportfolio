import React from 'react';

export default function ProjectMockup({ project }) {
  const { mockupType, title, badge } = project;

  return (
    <div className="mockup-frame" aria-label={`${title} interface preview`}>
      {/* Browser Chrome */}
      <div className="mockup-chrome">
        <div className="mockup-dots">
          <span />
          <span />
          <span />
        </div>
        <div className="mockup-url">
          {project.liveUrl ? project.liveUrl.replace('https://', '') : `bilel.dev/projects/${mockupType}`}
        </div>
        <span className="mockup-badge">{badge}</span>
      </div>

      {/* Bespoke Project Screen */}
      <div className="mockup-body">
        {mockupType === 'football' && (
          <div className="mockup-ui">
            <div className="mockup-ui-header">
              <div>
                <div className="mockup-ui-kicker">MULTI-ROLE SPORTS ENGINE</div>
                <div className="mockup-ui-title">Pitch Reservation &amp; Match Control</div>
              </div>
              <span className="mockup-pill-live">● LIVE</span>
            </div>
            <div className="mockup-role-grid">
              <div className="mockup-role-box">
                <span className="mockup-role-num">01</span>
                <span>Stadium Owner</span>
              </div>
              <div className="mockup-role-box">
                <span className="mockup-role-num">02</span>
                <span>Team Leader</span>
              </div>
              <div className="mockup-role-box">
                <span className="mockup-role-num">03</span>
                <span>Referee</span>
              </div>
              <div className="mockup-role-box">
                <span className="mockup-role-num">04</span>
                <span>Player Profile</span>
              </div>
            </div>
            <div className="mockup-bar-row">
              <span>Matchday Slot · 20:00</span>
              <span className="mockup-bar-status">CONFIRMED</span>
            </div>
          </div>
        )}

        {mockupType === 'invoice' && (
          <div className="mockup-ui">
            <div className="mockup-ui-header">
              <div>
                <div className="mockup-ui-kicker">NATHEEL · FOODICS POS + AI</div>
                <div className="mockup-ui-title">Invoice Indicator Analytics</div>
              </div>
              <span className="mockup-pill-live">AI SYNC</span>
            </div>
            <div className="mockup-metric-split">
              <div className="mockup-metric-card">
                <span className="mockup-metric-label">BEFORE</span>
                <span className="mockup-metric-val muted">3 Months</span>
              </div>
              <div className="mockup-metric-card highlight">
                <span className="mockup-metric-label">AFTER AI</span>
                <span className="mockup-metric-val">5 Mins</span>
              </div>
            </div>
            <div className="mockup-bar-row">
              <span>Automated Reconciliation</span>
              <span className="mockup-bar-status">99.4% FASTER</span>
            </div>
          </div>
        )}

        {mockupType === 'enterprise' && (
          <div className="mockup-ui">
            <div className="mockup-ui-header">
              <div>
                <div className="mockup-ui-kicker">CAP WAVE · WEB &amp; MOBILE</div>
                <div className="mockup-ui-title">Enterprise Operations Suite</div>
              </div>
              <span className="mockup-pill-live">FULL-STACK</span>
            </div>
            <div className="mockup-role-grid">
              <div className="mockup-role-box">
                <span className="mockup-role-num">KPI</span>
                <span>Live Dashboards</span>
              </div>
              <div className="mockup-role-box">
                <span className="mockup-role-num">APP</span>
                <span>Mobile Client</span>
              </div>
            </div>
            <div className="mockup-bar-row">
              <span>PostgreSQL + Node.js Core</span>
              <span className="mockup-bar-status">ACTIVE</span>
            </div>
          </div>
        )}

        {mockupType === 'restaurant' && (
          <div className="mockup-ui">
            <div className="mockup-ui-header">
              <div>
                <div className="mockup-ui-kicker">HAMMAMET SERVICE</div>
                <div className="mockup-ui-title">Restaurant Operations Hub</div>
              </div>
              <span className="mockup-pill-live">ADMIN + CLIENT</span>
            </div>
            <div className="mockup-role-grid">
              <div className="mockup-role-box">
                <span className="mockup-role-num">01</span>
                <span>Menus &amp; Orders</span>
              </div>
              <div className="mockup-role-box">
                <span className="mockup-role-num">02</span>
                <span>Table Reservations</span>
              </div>
            </div>
            <div className="mockup-bar-row">
              <span>Staff &amp; Kitchen Sync</span>
              <span className="mockup-bar-status">SECURED</span>
            </div>
          </div>
        )}

        {mockupType === 'telecom' && (
          <div className="mockup-ui">
            <div className="mockup-ui-header">
              <div>
                <div className="mockup-ui-kicker">TUNISIA TELECOM · NABEUL</div>
                <div className="mockup-ui-title">Partner Doctors Portal</div>
              </div>
              <span className="mockup-pill-live">INTERNAL</span>
            </div>
            <div className="mockup-role-grid">
              <div className="mockup-role-box">
                <span className="mockup-role-num">UI</span>
                <span>Directory &amp; Search</span>
              </div>
              <div className="mockup-role-box">
                <span className="mockup-role-num">DB</span>
                <span>Secure Access</span>
              </div>
            </div>
            <div className="mockup-bar-row">
              <span>Compliance &amp; Data Integrity</span>
              <span className="mockup-bar-status">VERIFIED</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
