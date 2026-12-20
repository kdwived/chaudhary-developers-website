import { inject } from '@vercel/analytics';
import { injectGoogleAnalytics } from './analytics';
import {
  BLOG_POSTS,
  CATEGORIES,
  DIRECTOR_INFO,
  LOCATION_GROUPS,
  PROPERTIES, sectorPrices, priceOptions,
  SITE_INFO,
  TESTIMONIALS,
  getPropertyBySlug,
  type PropertyItem,
} from '../data/properties';

const BUILD_WEB3FORMS_KEY =
  (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) || '';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const SESSION_SUPPRESS_KEY = 'cd_lead_popup_suppressed';

function normalizeWeb3FormsKey(val: unknown): string {
  const trimmed = String(val || '').trim();
  if (!trimmed || trimmed === 'YOUR_ACTUAL_ACCESS_KEY' || trimmed.startsWith('YOUR_')) return '';
  const uuidMatch = trimmed.match(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/i);
  return uuidMatch ? uuidMatch[0].toLowerCase() : trimmed;
}

function isUsableWeb3FormsKey(val: string): boolean {
  return Boolean(normalizeWeb3FormsKey(val));
}

let cachedWeb3FormsKey = normalizeWeb3FormsKey(BUILD_WEB3FORMS_KEY);
let pendingConfigFetch: Promise<string> | null = null;

async function resolveWeb3FormsKey(): Promise<string> {
  if (isUsableWeb3FormsKey(cachedWeb3FormsKey)) return cachedWeb3FormsKey;
  if (!pendingConfigFetch) {
    pendingConfigFetch = fetch('/api/form-config', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const runtimeKey = normalizeWeb3FormsKey(data && data.accessKey);
        if (runtimeKey) cachedWeb3FormsKey = runtimeKey;
        return cachedWeb3FormsKey;
      })
      .catch(() => cachedWeb3FormsKey)
      .finally(() => {
        pendingConfigFetch = null;
      });
  }
  return pendingConfigFetch;
}

function normalizeIndianMobile(raw: string): string {
  let digits = String(raw || '').replace(/[^\d]/g, '');
  if (digits.length === 12 && digits.startsWith('91')) digits = digits.slice(2);
  else if (digits.length === 11 && digits.startsWith('0')) digits = digits.slice(1);
  return digits;
}

function isValidIndianMobile(raw: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeIndianMobile(raw));
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(raw || '').trim());
}

function showFormStatus(el: HTMLElement | null, html: string, kind: 'is-error' | 'is-success'): void {
  if (!el) return;
  el.innerHTML = html;
  el.classList.remove('is-error', 'is-success');
  el.classList.add(kind, 'show');
}

function clearFormStatus(el: HTMLElement | null): void {
  if (!el) return;
  el.innerHTML = '';
  el.classList.remove('show', 'is-error', 'is-success');
}

export interface SubmitFormParams {
  formEl: HTMLFormElement;
  submitBtn: HTMLButtonElement | null;
  defaultBtnText: string;
  statusEl: HTMLElement | null;
  formSource: string;
  subject: string;
  fields: {
    name: string;
    phone: string;
    email?: string;
    interested_property?: string;
    interested_in?: string;
    preferred_budget?: string;
    referred_by?: string;
    referrer_name?: string;
    referrer_phone?: string;
    message: string;
    requireMessage?: boolean;
  };
  onSuccess?: () => void;
}

export async function submitWeb3Form({
  formEl,
  submitBtn,
  defaultBtnText,
  statusEl,
  formSource,
  subject,
  fields,
  onSuccess,
}: SubmitFormParams): Promise<void> {
  clearFormStatus(statusEl);

  if (!fields.name || fields.name.length < 2) {
    showFormStatus(statusEl, '<strong>Required:</strong> Please enter your full name.', 'is-error');
    const nameInput = formEl.querySelector<HTMLElement>('[name="name"]');
    if (nameInput) nameInput.focus();
    return;
  }

  if (!isValidIndianMobile(fields.phone)) {
    showFormStatus(
      statusEl,
      '<strong>Valid Indian Mobile Required:</strong> Please enter a valid 10-digit Indian mobile number (starting with 6–9, optional +91 prefix).',
      'is-error'
    );
    const phoneInput = formEl.querySelector<HTMLElement>('[name="phone"]');
    if (phoneInput) phoneInput.focus();
    return;
  }

  if (fields.email && !isValidEmail(fields.email)) {
    showFormStatus(
      statusEl,
      '<strong>Invalid Email:</strong> Please enter a valid email address or leave it blank.',
      'is-error'
    );
    const emailInput = formEl.querySelector<HTMLElement>('[name="email"]');
    if (emailInput) emailInput.focus();
    return;
  }

  if (fields.requireMessage && (!fields.message || fields.message.length < 3)) {
    showFormStatus(
      statusEl,
      '<strong>Message Required:</strong> Please share a brief note or preferred visit time.',
      'is-error'
    );
    const msgInput = formEl.querySelector<HTMLElement>('[name="message"]');
    if (msgInput) msgInput.focus();
    return;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    submitBtn.textContent = 'SENDING ENQUIRY...';
  }

  const activeAccessKey = await resolveWeb3FormsKey();

  if (!isUsableWeb3FormsKey(activeAccessKey)) {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      submitBtn.textContent = defaultBtnText;
    }
    showFormStatus(
      statusEl,
      `<strong>Web3Forms Access Key Not Detected:</strong> Set <code>VITE_WEB3FORMS_ACCESS_KEY</code> (or <code>WEB3FORMS_ACCESS_KEY</code>) in your environment secrets and restart/redeploy. Meanwhile, connect immediately:<div class="form-status-actions"><a class="cd-btn-gold" href="${SITE_INFO.phoneTel}">Call ${SITE_INFO.phoneDisplay}</a><a class="cd-btn-outline" target="_blank" rel="noopener noreferrer" href="${SITE_INFO.waBase + encodeURIComponent(`Enquiry from ${fields.name} (${fields.phone}): ${fields.interested_property || fields.interested_in || 'General Enquiry'}`)}">WhatsApp Enquiry</a></div>`,
      'is-error'
    );
    return;
  }

  const payload: Record<string, string> = {
    access_key: activeAccessKey,
    subject,
    from_name: 'Chaudhary Developers Website',
    form_source: formSource,
    name: fields.name,
    phone: `+91 ${normalizeIndianMobile(fields.phone)}`,
    page_url: window.location.href,
    submission_datetime: new Date().toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }),
    message: fields.message || 'Callback requested via website form.',
  };

  if (fields.email) payload.email = fields.email;
  if (fields.interested_property) payload.interested_property = fields.interested_property;
  if (fields.interested_in) payload.interested_in = fields.interested_in;
  if (fields.preferred_budget) payload.preferred_budget = fields.preferred_budget;
  if (fields.referred_by) payload.referred_by = fields.referred_by;
  if (fields.referrer_name) payload.referrer_name = fields.referrer_name;
  if (fields.referrer_phone) payload.referrer_phone = `+91 ${normalizeIndianMobile(fields.referrer_phone)}`;

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.success) {
      throw new Error(data.message || 'Unable to submit enquiry right now. Please try again.');
    }

    formEl.reset();
    if (typeof onSuccess === 'function') {
      onSuccess();
    } else {
      showFormStatus(
        statusEl,
        '<strong>Thank You!</strong> Your enquiry has been received successfully. Our team will contact you shortly.',
        'is-success'
      );
    }
  } catch (err) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : 'Network error occurred. Please check your connection and try again.';
    showFormStatus(statusEl, `<strong>Submission Error:</strong> ${message}`, 'is-error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      submitBtn.textContent = defaultBtnText;
    }
  }
}

export function getPropertySelectValue(p: PropertyItem): string {
  return `${p.title} (${p.location.split('•')[0].trim()} — ${p.price})`;
}

export function renderPropertyCardHTML(p: PropertyItem): string {
  return `
    <article class="prop-card">
      <a class="prop-media" href="${p.url}" aria-label="View ${p.title}">
        <img src="${p.cardImage}" alt="${p.title}" loading="lazy" />
        <span class="prop-tag">${p.badge}</span>
        <span class="prop-price-pill">${p.price}</span>
      </a>
      <div class="prop-body">
        <div>
          <div class="prop-loc">${p.location}</div>
          <h3 class="prop-title"><a href="${p.url}">${p.title}</a></h3>
        </div>
        <p class="prop-desc">${p.shortDesc}</p>
        <div class="prop-specs-grid">
          <div class="prop-spec-item"><small>Configuration</small><span>${p.bhk}</span></div>
          <div class="prop-spec-item"><small>Area / Size</small><span>${p.area}</span></div>
          <div class="prop-spec-item"><small>Furnishing</small><span>${p.furnishing.split('(')[0].trim()}</span></div>
          <div class="prop-spec-item"><small>Plan / Down Payment</small><span>${p.downPayment}</span></div>
        </div>
        <div class="prop-actions">
          <a class="cd-btn-gold" href="${p.url}">View Project Page</a>
          <button type="button" class="cd-btn-outline" data-open-lead="${p.id}">Enquire Now</button>
        </div>
      </div>
    </article>
  `;
}

export function renderComingUpCardHTML(): string {
  return `
    <article class="prop-card prop-card--upcoming">
      <div class="prop-upcoming-banner">
        <span class="coming-sticker"><span class="coming-sticker-dot"></span> Coming Up More</span>
        <p>New residential launches across Noida NCR &amp; Uttarakhand corridors are currently in pre-release.</p>
      </div>
      <div class="prop-body">
        <div>
          <div class="prop-loc">Noida NCR &amp; Haridwar Expansion</div>
          <h3 class="prop-title">Upcoming Residential Phases &amp; Plots</h3>
        </div>
        <p class="prop-desc">
          Register your family preferences early to receive verified floor plans, launch BSP sheets, and pre-release site walkthrough priority.
        </p>
        <div class="prop-specs-grid">
          <div class="prop-spec-item"><small>Status</small><span>Coming Up Soon</span></div>
          <div class="prop-spec-item"><small>Types</small><span>Flats, Villas &amp; Plots</span></div>
          <div class="prop-spec-item"><small>Early Access</small><span>Direct Developer Desk</span></div>
          <div class="prop-spec-item"><small>Updates</small><span>Call &amp; WhatsApp</span></div>
        </div>
        <div class="prop-actions">
          <button type="button" class="cd-btn-gold" data-open-lead="Upcoming Projects — Priority Updates">Notify Me</button>
          <a class="cd-btn-outline" href="/contact">Contact Desk</a>
        </div>
      </div>
    </article>
  `;
}

function renderHeader(
  activeKey: 'home' | 'about' | 'projects' | 'blog' | 'referral' | 'reviews' | 'contact' | 'privacy'
): string {
  return `
    <header class="cd-header">
      <div class="cd-header-inner">
        <a class="cd-header-logo" href="/" aria-label="Chaudhary Developers — We Make Homes">
          <img src="${SITE_INFO.logoUrl}" alt="Chaudhary Developers — We Make Homes" />
        </a>
        <nav class="cd-nav-pill" aria-label="Primary">
          <a href="/" class="${activeKey === 'home' ? 'active' : ''}">Home</a>
          <a href="/about" class="${activeKey === 'about' ? 'active' : ''}">About Us</a>
          <a href="/projects" class="${activeKey === 'projects' ? 'active' : ''}">Our Projects</a>
          <a href="/blog" class="${activeKey === 'blog' ? 'active' : ''}">Blog</a>
          <a href="/referral" class="${activeKey === 'referral' ? 'active' : ''}">Referral</a>
          <a href="/reviews" class="${activeKey === 'reviews' ? 'active' : ''}">Reviews</a>
          <a href="/contact" class="${activeKey === 'contact' ? 'active' : ''}">Contact Us</a>
        </nav>
        <a class="cd-callnow" href="${SITE_INFO.phoneTel}">CALL NOW</a>
      </div>
    </header>
  `;
}

function renderFooter(): string {
  const projectLinks = PROPERTIES.map(
    (p) => `<li><a href="${p.url}">${p.title.replace('Riverside City — ', 'Riverside City: ')}</a></li>`
  ).join('');

  return `
    <footer class="cd-footer">
      <div class="footer-grid">
        <div>
          <div class="footer-logo-badge">
            <img src="${SITE_INFO.logoUrl}" alt="Chaudhary Developers — We Make Homes" />
          </div>
          <div style="font-family:'Outfit',sans-serif; font-size:18px; font-weight:600; color:#F8F5EF; letter-spacing:0.06em;">
            ${SITE_INFO.brandName}
          </div>
          <div style="font-size:12px; letter-spacing:0.2em; color:#E7B66A; margin-top:4px;">${SITE_INFO.tagline}</div>
          <p style="font-size:13px; line-height:1.65; color:#EAE1D5; margin-top:12px; max-width:320px;">
            Thoughtfully curated homes and residential opportunities across Noida Sectors 73 and 110 and near Patanjali on the Delhi–Haridwar Highway.
          </p>
        </div>

        <div class="footer-col">
          <h4>Website Pages</h4>
          <ul class="footer-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/projects">Our Projects</a></li>
            <li><a href="/blog">Blog &amp; Director Portfolio</a></li>
            <li><a href="/referral">Referral Program</a></li>
            <li><a href="/reviews">Google Reviews</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>Project Landing Pages</h4>
          <ul class="footer-links">
            ${projectLinks}
          </ul>
        </div>

        <div class="footer-col">
          <h4>Direct Advisory</h4>
          <ul class="footer-links">
            <li><a href="${SITE_INFO.phoneTel}" style="color:#F8F5EF; font-weight:600;">${SITE_INFO.phoneDisplay}</a></li>
            <li><a href="/blog">Director (${DIRECTOR_INFO.name}): ${DIRECTOR_INFO.phoneDisplay}</a></li>
            <li><a target="_blank" rel="noopener noreferrer" href="${SITE_INFO.waBase}Hello%20Chaudhary%20Developers%2C%20I%20would%20like%20more%20details.">Chat on WhatsApp</a></li>
            <li><a target="_blank" rel="noopener noreferrer" href="${SITE_INFO.googleBusinessUrl}">Google Reviews Profile</a></li>
            <li><button type="button" data-open-lead="General Enquiry">Request a Callback</button></li>
            <li style="font-size:12.5px; color:#EAE1D5; line-height:1.55;">Active Locations: Noida Sectors 73 and 110 &amp; Haridwar (NH-334 Riverside City)</li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <span>CHAUDHARY DEVELOPERS — WE MAKE HOMES • <a href="/privacy" style="color:#E7B66A; text-decoration:underline; text-underline-offset:3px;">Privacy Policy</a></span>
        <span>Call ${SITE_INFO.phoneDisplay} • Pricing &amp; loan figures subject to availability and lender verification.</span>
      </div>
    </footer>
  `;
}

function renderLeadPopupHTML(): string {
  const options = [
    ...PROPERTIES.map((p) => {
      const label = getPropertySelectValue(p);
      return `<option value="${label}" data-prop-id="${p.id}">${label}</option>`;
    }),
    '<option value="Upcoming Projects — Priority Updates">Upcoming Projects — Priority Updates (Coming Up More)</option>',
    ...sectorPrices.map(o => `<option>${o.label}</option>`),
          '<option value="General Enquiry">General Enquiry</option>',
  ].join('');

  return `
    <div class="lead-popup-backdrop" id="leadPopup" role="dialog" aria-modal="true" aria-labelledby="lpHeading">
      <div class="lead-popup-dialog">
        <aside class="lead-popup-aside">
          <div>
            <span class="lead-popup-aside-badge">Chaudhary Developers • We Make Homes</span>
            <h3>Trusted Property Guidance Across Noida &amp; Haridwar</h3>
            <div class="lead-popup-photo" style="margin-top:14px;">
              <img src="/assets/extracted/noida_living.jpg" alt="Chaudhary Developers Featured Interior" loading="lazy" />
            </div>
            <ul class="lead-popup-aside-list">
              <li>Ambika Apartment • 1 &amp; 3 BHK in Noida Sector 73</li>
              <li>Ashirwad Apartment • 4 BHK in Noida Sector 73</li>
              <li>Grah Pravesh • 3 &amp; 4 BHK in Noida Sector 73</li>
              <li>Shoolin Home • 3 BHK in Noida Sector 73</li>
              <li>Sidh Apartment • 4 BHK in Noida Sector 73</li>
              <li>Ready-to-Move 2 &amp; 3 BHK in Noida Sector 110</li>
              <li>Riverside City Villas, Plots &amp; 4 BHK + S (Haridwar)</li>
              <li>Refer Friends &amp; Family via Our Referral Program</li>
            </ul>
          </div>
          <div class="lead-popup-desk">
            Direct Sales &amp; Advisory Desk
            <a href="${SITE_INFO.phoneTel}">${SITE_INFO.phoneDisplay}</a>
          </div>
        </aside>

        <div class="lead-popup-main">
          <button type="button" class="lead-popup-close" id="lpCloseBtn" aria-label="Close callback form">&times;</button>
          <div class="lead-popup-header">
            <span class="cd-kicker" style="margin-bottom:8px;">Property Consultation &amp; Referral</span>
            <h2 id="lpHeading">Find Your Dream Home</h2>
            <p>Request a property callback or refer a buyer under the Chaudhary Developers Referral Program.</p>
          </div>

          <div class="lead-mode-bar" role="tablist" aria-label="Lead Popup Mode">
            <button type="button" class="lead-mode-btn active" data-lp-mode="enquiry" aria-selected="true">Property Enquiry</button>
            <button type="button" class="lead-mode-btn" data-lp-mode="referral" aria-selected="false">Referral Program</button>
          </div>

          <form class="lead-popup-form" id="leadPopupForm" novalidate>
            <div class="form-field">
              <label for="lpName">Full Name *</label>
              <input type="text" id="lpName" name="name" placeholder="Enter your full name" required />
            </div>
            <div class="form-field">
              <label for="lpPhone">Mobile Number *</label>
              <input type="tel" id="lpPhone" name="phone" placeholder="+91 83XXX XXXXX" required />
            </div>
            <div class="form-field">
              <label for="lpProperty">Interested Property</label>
              <select id="lpProperty" name="interested_property">${options}</select>
            </div>
            <div class="form-field">
              <label for="lpBudget">Preferred Budget</label>
              <select id="lpBudget" name="preferred_budget">
                <option value="Below ₹40 Lakh">Below ₹40 Lakh</option>
                <option value="₹40–50 Lakh">₹40–50 Lakh</option>
                <option value="₹50–60 Lakh">₹50–60 Lakh</option>
                <option value="₹60–75 Lakh">₹60–75 Lakh</option>
                <option value="₹75 Lakh+">₹75 Lakh+</option>
                <option value="Not Decided Yet">Not Decided Yet</option>
              </select>
            </div>
            <div class="form-field form-field--full">
              <label for="lpReferredBy">Referred By — Referral Program (Optional)</label>
              <input type="text" id="lpReferredBy" name="referred_by" placeholder="Referrer's Name or Mobile Number (if referred)" />
            </div>
            <div class="form-field form-field--full">
              <label for="lpMessage">Message (Optional)</label>
              <textarea id="lpMessage" name="message" placeholder="Preferred location, configuration, or callback timing..."></textarea>
            </div>
            <div class="form-field form-field--full">
              <button type="submit" class="cd-btn-gold" id="lpSubmitBtn" style="width:100%;">REQUEST A CALLBACK</button>
            </div>
            <div class="form-status" id="lpStatus" aria-live="polite"></div>
          </form>

          <form class="lead-popup-form" id="leadReferralForm" style="display:none;" novalidate>
            <div class="lead-referral-banner">
              <span><strong>Refer &amp; Earn:</strong> Submit a friend or family member looking for a home or plot.</span>
              <a href="/referral" style="color:#493329; font-weight:600; text-decoration:underline;">Program Details &rarr;</a>
            </div>
            <div class="form-field">
              <label for="lpRefYourName">Your Full Name *</label>
              <input type="text" id="lpRefYourName" name="referrer_name" placeholder="Your name" required />
            </div>
            <div class="form-field">
              <label for="lpRefYourPhone">Your Mobile Number *</label>
              <input type="tel" id="lpRefYourPhone" name="referrer_phone" placeholder="+91 83XXX XXXXX" required />
            </div>
            <div class="form-field">
              <label for="lpRefBuyerName">Friend / Buyer Name *</label>
              <input type="text" id="lpRefBuyerName" name="name" placeholder="Referred buyer's name" required />
            </div>
            <div class="form-field">
              <label for="lpRefBuyerPhone">Friend / Buyer Mobile *</label>
              <input type="tel" id="lpRefBuyerPhone" name="phone" placeholder="+91 98XXX XXXXX" required />
            </div>
            <div class="form-field form-field--full">
              <label for="lpRefProperty">Property / Location Interested In</label>
              <select id="lpRefProperty" name="interested_property">${options}</select>
            </div>
            <div class="form-field form-field--full">
              <label for="lpRefMsg">Notes (Optional)</label>
              <textarea id="lpRefMsg" name="message" placeholder="Preferred location, timeline, or visit details..."></textarea>
            </div>
            <div class="form-field form-field--full">
              <button type="submit" class="cd-btn-gold" id="lpRefSubmitBtn" style="width:100%;">SUBMIT REFERRAL</button>
            </div>
            <div class="form-status" id="lpRefStatus" aria-live="polite"></div>
          </form>

          <div class="lead-popup-success" id="lpSuccess" aria-live="polite">
            <div class="lead-popup-success-badge">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>
            </div>
            <h3>Thank You!</h3>
            <p id="lpSuccessMsg">Your enquiry has been received successfully. Our team will contact you shortly.</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:6px;">
              <button type="button" class="cd-btn-gold" id="lpDoneBtn">Continue Browsing</button>
              <a class="cd-btn-outline" href="${SITE_INFO.phoneTel}">Call ${SITE_INFO.phoneDisplay}</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function setupLeadPopup(): (propIdOrLabel?: string, isAuto?: boolean) => void {
  const host = document.getElementById('leadPopupMount');
  if (host) {
    host.innerHTML = renderLeadPopupHTML();
  }

  const leadPopup = document.getElementById('leadPopup');
  const lpCloseBtn = document.getElementById('lpCloseBtn');
  const lpDoneBtn = document.getElementById('lpDoneBtn');
  const leadPopupForm = document.getElementById('leadPopupForm') as HTMLFormElement | null;
  const leadReferralForm = document.getElementById('leadReferralForm') as HTMLFormElement | null;
  const lpProperty = document.getElementById('lpProperty') as HTMLSelectElement | null;
  const lpRefProperty = document.getElementById('lpRefProperty') as HTMLSelectElement | null;
  const lpSubmitBtn = document.getElementById('lpSubmitBtn') as HTMLButtonElement | null;
  const lpRefSubmitBtn = document.getElementById('lpRefSubmitBtn') as HTMLButtonElement | null;
  const lpStatus = document.getElementById('lpStatus');
  const lpRefStatus = document.getElementById('lpRefStatus');
  const lpSuccess = document.getElementById('lpSuccess');
  const lpSuccessMsg = document.getElementById('lpSuccessMsg');

  let activeMode: 'enquiry' | 'referral' = 'enquiry';
  let autoPopupTimer: number | null = null;

  const setMode = (mode: 'enquiry' | 'referral') => {
    activeMode = mode;
    if (leadPopup) {
      leadPopup.querySelectorAll<HTMLButtonElement>('[data-lp-mode]').forEach((b) => {
        const isOn = b.getAttribute('data-lp-mode') === mode;
        b.classList.toggle('active', isOn);
        b.setAttribute('aria-selected', isOn ? 'true' : 'false');
      });
    }
    if (leadPopupForm) leadPopupForm.style.display = mode === 'enquiry' ? 'grid' : 'none';
    if (leadReferralForm) leadReferralForm.style.display = mode === 'referral' ? 'grid' : 'none';
    if (lpSuccess) lpSuccess.classList.remove('show');
    clearFormStatus(lpStatus);
    clearFormStatus(lpRefStatus);
  };

  if (leadPopup) {
    leadPopup.querySelectorAll<HTMLButtonElement>('[data-lp-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setMode(btn.getAttribute('data-lp-mode') === 'referral' ? 'referral' : 'enquiry');
      });
    });
  }

  const isSuppressed = () => {
    try {
      return sessionStorage.getItem(SESSION_SUPPRESS_KEY) === '1';
    } catch {
      return false;
    }
  };

  const markSuppressed = () => {
    try {
      sessionStorage.setItem(SESSION_SUPPRESS_KEY, '1');
    } catch {}
  };

  function openLeadPopup(propIdOrLabel?: string, isAuto?: boolean): void {
    if (!leadPopup) return;
    if (autoPopupTimer !== null) {
      window.clearTimeout(autoPopupTimer);
      autoPopupTimer = null;
    }

    const startReferral = propIdOrLabel === 'referral';
    setMode(startReferral ? 'referral' : 'enquiry');

    if (lpProperty && propIdOrLabel && !startReferral) {
      const matchedProp = getPropertyBySlug(propIdOrLabel);
      if (matchedProp) {
        lpProperty.value = getPropertySelectValue(matchedProp);
      } else {
        const matchOpt = Array.from(lpProperty.options).find((o) => o.value === propIdOrLabel);
        lpProperty.value = matchOpt ? matchOpt.value : 'General Enquiry';
      }
    } else if (lpProperty && isAuto) {
      lpProperty.value = 'General Enquiry';
    }

    leadPopup.classList.add('open');
    document.body.style.overflow = 'hidden';
    const dialog = leadPopup.querySelector('.lead-popup-dialog');
    if (dialog) dialog.scrollTop = 0;

    window.setTimeout(() => {
      const focusTarget = document.getElementById(startReferral ? 'lpRefYourName' : 'lpName');
      if (focusTarget && leadPopup.classList.contains('open')) focusTarget.focus();
    }, 60);
  }

  function closeLeadPopup(): void {
    if (!leadPopup || !leadPopup.classList.contains('open')) return;
    leadPopup.classList.remove('open');
    markSuppressed();
    document.body.style.overflow = '';
  }

  if (!isSuppressed()) {
    autoPopupTimer = window.setTimeout(() => {
      if (!isSuppressed() && leadPopup && !leadPopup.classList.contains('open')) {
        openLeadPopup('General Enquiry', true);
      }
    }, 10000);
  }

  if (lpCloseBtn) lpCloseBtn.addEventListener('click', closeLeadPopup);
  if (lpDoneBtn) lpDoneBtn.addEventListener('click', closeLeadPopup);
  if (leadPopup) {
    leadPopup.addEventListener('click', (e) => {
      if (e.target === leadPopup) closeLeadPopup();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && leadPopup && leadPopup.classList.contains('open')) {
      closeLeadPopup();
    }
  });

  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement | null;
    const btn = target && target.closest<HTMLElement>('[data-open-lead]');
    if (!btn) return;
    e.preventDefault();
    openLeadPopup(btn.getAttribute('data-open-lead') || 'General Enquiry', false);
  });

  if (leadPopupForm) {
    leadPopupForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('lpName') as HTMLInputElement).value.trim();
      const phone = (document.getElementById('lpPhone') as HTMLInputElement).value.trim();
      const interestedProperty = lpProperty ? lpProperty.value : 'General Enquiry';
      const preferredBudget = (document.getElementById('lpBudget') as HTMLSelectElement).value;
      const referredBy = (document.getElementById('lpReferredBy') as HTMLInputElement | null)?.value.trim() || '';
      const message = (document.getElementById('lpMessage') as HTMLTextAreaElement).value.trim();

      submitWeb3Form({
        formEl: leadPopupForm,
        submitBtn: lpSubmitBtn,
        defaultBtnText: 'REQUEST A CALLBACK',
        statusEl: lpStatus,
        formSource: `Lead Popup (${document.title})`,
        subject: 'New Property Enquiry — Chaudhary Developers',
        fields: {
          name,
          phone,
          interested_property: interestedProperty,
          preferred_budget: preferredBudget,
          referred_by: referredBy || undefined,
          message,
          requireMessage: false,
        },
        onSuccess: () => {
          markSuppressed();
          if (leadPopupForm) leadPopupForm.style.display = 'none';
          if (lpSuccessMsg) {
            lpSuccessMsg.textContent = 'Your enquiry has been received successfully. Our team will contact you shortly.';
          }
          if (lpSuccess) lpSuccess.classList.add('show');
        },
      });
    });
  }

  if (leadReferralForm) {
    leadReferralForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const referrerName = (document.getElementById('lpRefYourName') as HTMLInputElement).value.trim();
      const referrerPhone = (document.getElementById('lpRefYourPhone') as HTMLInputElement).value.trim();
      const buyerName = (document.getElementById('lpRefBuyerName') as HTMLInputElement).value.trim();
      const buyerPhone = (document.getElementById('lpRefBuyerPhone') as HTMLInputElement).value.trim();
      const interestedProperty = lpRefProperty ? lpRefProperty.value : 'General Enquiry';
      const msg = (document.getElementById('lpRefMsg') as HTMLTextAreaElement).value.trim();

      if (!referrerName || referrerName.length < 2) {
        showFormStatus(lpRefStatus, '<strong>Required:</strong> Please enter your full name as referrer.', 'is-error');
        return;
      }
      if (!isValidIndianMobile(referrerPhone)) {
        showFormStatus(
          lpRefStatus,
          '<strong>Valid Mobile Required:</strong> Please enter your valid 10-digit Indian mobile number.',
          'is-error'
        );
        return;
      }

      submitWeb3Form({
        formEl: leadReferralForm,
        submitBtn: lpRefSubmitBtn,
        defaultBtnText: 'SUBMIT REFERRAL',
        statusEl: lpRefStatus,
        formSource: `Lead Popup Referral (${document.title})`,
        subject: 'New Referral Program Lead — Chaudhary Developers',
        fields: {
          name: buyerName,
          phone: buyerPhone,
          referrer_name: referrerName,
          referrer_phone: referrerPhone,
          interested_property: interestedProperty,
          message: msg || `Referred by ${referrerName} (+91 ${normalizeIndianMobile(referrerPhone)}).`,
          requireMessage: false,
        },
        onSuccess: () => {
          markSuppressed();
          if (leadReferralForm) leadReferralForm.style.display = 'none';
          if (lpSuccessMsg) {
            lpSuccessMsg.textContent =
              'Your referral has been registered! Our team will reach out to the buyer and coordinate rewards with you.';
          }
          if (lpSuccess) lpSuccess.classList.add('show');
        },
      });
    });
  }

  void activeMode;
  return openLeadPopup;
}

function initProjectsDirectory(): void {
  const locBar = document.getElementById('projectsLocationBar');
  const filterBar = document.getElementById('projectsFilterBar');
  const grid = document.getElementById('projectsCatalogGrid');
  if (!grid) return;

  let activeLocation: 'all' | 'noida' | 'noida73' | 'haridwar' = 'all';
  let activeCat = 'all';

  const renderGrid = () => {
    if (locBar) {
      locBar.querySelectorAll<HTMLButtonElement>('.loc-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-loc') === activeLocation);
      });
    }
    if (filterBar) {
      filterBar.querySelectorAll<HTMLButtonElement>('.filter-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.getAttribute('data-cat') === activeCat);
      });
    }

    const filtered = PROPERTIES.filter((p) => {
      const matchLoc = activeLocation === 'all' || p.corridor === activeLocation;
      const matchCat = activeCat === 'all' || p.categories.includes(activeCat);
      return matchLoc && matchCat;
    });

    const corridorsToShow: Array<'noida' | 'noida73' | 'haridwar'> =
      activeLocation === 'all' ? ['noida', 'noida73', 'haridwar'] : [activeLocation];

    const groupsHtml = corridorsToShow
      .map((corridorKey) => {
        const groupItems = filtered.filter((p) => p.corridor === corridorKey);
        const prices = priceOptions(corridorKey, activeCat);
            if (!groupItems.length && !prices) return '';
        const meta = LOCATION_GROUPS.find((g) => g.id === corridorKey);
        return `
          <div class="loc-group">
            <div class="loc-group-head">
              <div>
                <small>Location Corridor</small>
                <h3>${meta ? meta.label : corridorKey}</h3>
              </div>
              <span class="loc-group-badge">${prices ? 'Apartment prices • Enquire by size' : meta?.subtitle || ''}</span>
            </div>
            ${prices}
            <div class="prop-grid">
              ${groupItems.map(renderPropertyCardHTML).join('')}
              ${corridorsToShow.length === 1 || corridorKey === 'haridwar' ? renderComingUpCardHTML() : ''}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join('');

    grid.classList.remove('prop-grid');
    grid.classList.add('loc-groups-stack');
    grid.innerHTML =
      groupsHtml ||
      `
        <div class="loc-group">
          <div class="loc-group-head">
            <div>
              <small>No Exact Match</small>
              <h3>No listings match this filter combination — explore upcoming phases</h3>
            </div>
          </div>
          <div class="prop-grid">${renderComingUpCardHTML()}</div>
        </div>
      `;
  };

  if (locBar) {
    locBar.innerHTML = LOCATION_GROUPS.map(
      (loc) =>
        `<button type="button" class="loc-btn ${loc.id === 'all' ? 'active' : ''}" data-loc="${loc.id}">${loc.label}</button>`
    ).join('');
    locBar.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-loc]');
      if (btn) {
        const nextLoc = btn.getAttribute('data-loc') as 'all' | 'noida' | 'noida73' | 'haridwar' | null;
        activeLocation = nextLoc || 'all';
        renderGrid();
      }
    });
  }

  if (filterBar) {
    filterBar.innerHTML = CATEGORIES.map(
      (c) =>
        `<button type="button" class="filter-btn ${c.id === 'all' ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`
    ).join('');
    filterBar.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-cat]');
      if (btn) {
        activeCat = btn.getAttribute('data-cat') || 'all';
        renderGrid();
      }
    });
  }

  const params = new URLSearchParams(window.location.search);
  const urlCat = params.get('category');
  const urlLoc = params.get('location');
  if (urlCat && CATEGORIES.some((c) => c.id === urlCat)) activeCat = urlCat;
  if (urlLoc === 'noida' || urlLoc === 'noida73' || urlLoc === 'haridwar') activeLocation = urlLoc;
  renderGrid();
}

function initProjectDetailLanding(slug: string): void {
  const mount = document.getElementById('projectLandingMount');
  const p = getPropertyBySlug(slug);
  if (!mount || !p) return;

  const waText = encodeURIComponent(
    `Hello Chaudhary Developers, I would like full details & site visit booking for: ${p.title} (${p.location} — ${p.price}).`
  );

  const otherProjects = PROPERTIES.filter((item) => item.id !== p.id).slice(0, 2);

  const pdfButton = p.floorPlanUrl
      ? `<a class="cd-btn-outline" href="${p.floorPlanUrl}" target="_blank" rel="noopener noreferrer">View full floor plan</a>
         <a class="cd-btn-outline" href="${p.floorPlanUrl}" download="Ambika-Apartment-Floor-Plan.png">Download floor plan</a>`
      : p.pdfUrl
    ? `<a class="cd-btn-outline" href="${p.pdfUrl}" target="_blank" rel="noopener noreferrer" download>${p.pdfLabel || 'Download Brochure / Plan (PDF)'}</a>`
    : '';

  const videoBlock = p.videos.length
    ? `
      <div class="detail-panel" style="margin-top:26px;">
        <h3>Walkthrough Videos — ${p.title}</h3>
        <div class="detail-video-row">
          ${p.videos
            .map(
              (vid) => `
                <div class="detail-video-box">
                  <video controls playsinline preload="metadata" poster="${vid.poster}" src="${vid.src}"></video>
                  <div class="detail-video-cap">${vid.label}</div>
                </div>
              `
            )
            .join('')}
        </div>
      </div>
    `
    : '';

  mount.innerHTML = `
    <section class="cd-page-hero">
      <div class="cd-wrap">
        <div class="cd-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href="/projects">Our Projects</a>
          <span>/</span>
          <span>${p.title}</span>
        </div>
        <span class="cd-kicker">${p.type}</span>
        <h1>${p.title}</h1>
        <p class="cd-lead">${p.address}</p>
      </div>
    </section>

    <section class="cd-sec cd-sec--offwhite">
      <div class="cd-wrap">
        <div class="detail-hero-grid">
          <div>
            <div class="detail-gallery-main">
              <img id="pdMainImg" ${p.floorPlanUrl ? 'style="object-fit:contain;background:white"' : ''} src="${p.gallery[0].src}" alt="${p.gallery[0].alt}" />
              <button type="button" class="detail-gal-nav detail-gal-prev" id="pdPrev" ${p.gallery.length < 2 ? 'style="display:none"' : ''} aria-label="Previous photo">&lsaquo;</button>
              <button type="button" class="detail-gal-nav detail-gal-next" id="pdNext" ${p.gallery.length < 2 ? 'style="display:none"' : ''} aria-label="Next photo">&rsaquo;</button>
            </div>
            <div class="detail-thumbs" id="pdThumbs" ${p.gallery.length < 2 ? 'style="display:none"' : ''}>
              ${p.gallery
                .map(
                  (g, i) => `
                    <button type="button" class="detail-thumb ${i === 0 ? 'active' : ''}" data-slide="${i}" aria-label="${g.alt}">
                      <img src="${g.src}" alt="${g.alt}" />
                    </button>
                  `
                )
                .join('')}
            </div>
            <div id="pdImgCaption" style="font-size:12.5px; color:#75665D; margin-top:6px;">${p.gallery[0].alt}</div>
          </div>

          <div class="detail-summary-box">
            <div class="detail-approval-strip">${p.approvalTag}</div>
            <p style="font-size:14.5px; line-height:1.72; color:#75665D;">${p.description}</p>
            <div class="detail-specs-list">
              <div><small>BHK / Type</small><span>${p.bhk}</span></div>
              <div><small>Area / Size</small><span>${p.area}</span></div>
              <div><small>Price / Pricing</small><span style="color:#F39800;">${p.price}</span></div>
              <div><small>Plan / Inclusion</small><span>${p.furnishing}</span></div>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button type="button" class="cd-btn-gold" data-open-lead="${p.id}">Enquire / Book Site Visit</button>
              <a class="cd-btn-outline" href="${SITE_INFO.phoneTel}">Call ${SITE_INFO.phoneDisplay}</a>
              <a class="cd-btn-outline" target="_blank" rel="noopener noreferrer" href="${SITE_INFO.waBase + waText}">WhatsApp</a>
              ${pdfButton}
            </div>
          </div>
        </div>

        ${p.corridor === 'haridwar' ? '' : `<div class="detail-panel" style="margin-top:20px"><h3>Other apartment prices in Noida Sector ${p.corridor === 'noida73' ? '73' : '110'}</h3>${priceOptions(p.corridor)}</div>`}
        <div class="detail-two-col">
          <div class="detail-panel">
            <h3>Pricing &amp; Payment Breakdown</h3>
            <table class="detail-pricing-table">
              <tbody>
                ${p.pricingRows.map((row) => `<tr><td>${row[0]}</td><td>${row[1]}</td></tr>`).join('')}
              </tbody>
            </table>
            <p style="font-size:12.5px; color:#75665D; margin-top:14px; line-height:1.55;">
              <strong style="color:#493329;">Loan &amp; Registry Info:</strong> ${p.loanNote}
            </p>
          </div>

          <div class="detail-panel">
            <h3>Features &amp; Specifications</h3>
            <ul class="detail-list">
              ${p.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <h3 style="margin-top:22px;">Nearby Connectivity</h3>
            <ul class="detail-list">
              ${p.nearby.map((n) => `<li>${n}</li>`).join('')}
            </ul>
          </div>
        </div>

        ${videoBlock}

        <div class="detail-panel" style="margin-top:26px;">
          <h3>Direct Enquiry for ${p.title}</h3>
          <form id="projectLandingForm" class="lead-popup-form" style="gap:14px;" novalidate>
            <div class="form-field">
              <label for="plName">Full Name *</label>
              <input type="text" id="plName" name="name" required placeholder="Enter your full name" />
            </div>
            <div class="form-field">
              <label for="plPhone">Mobile Number *</label>
              <input type="tel" id="plPhone" name="phone" required placeholder="+91 98XXX XXXXX" />
            </div>
            <div class="form-field form-field--full">
              <label for="plMsg">Message</label>
              <input type="text" id="plMsg" name="message" value="Interested in ${p.title} (${p.price}). Please share details or schedule a site visit." />
            </div>
            <div class="form-field form-field--full">
              <button type="submit" class="cd-btn-gold" id="plSubmitBtn">REQUEST A CALLBACK</button>
            </div>
            <div class="form-status" id="plStatus" aria-live="polite"></div>
          </form>
        </div>
      </div>
    </section>

    <section class="cd-sec cd-sec--beige">
      <div class="cd-wrap">
        <div class="sec-head-row">
          <div>
            <span class="cd-kicker">Explore More Projects</span>
            <h2 class="cd-heading">Compare Other <span class="accent">Verified Homes</span></h2>
          </div>
          <a class="cd-btn-outline" href="/projects">View All Projects</a>
        </div>
        <div class="prop-grid">
          ${otherProjects.map(renderPropertyCardHTML).join('')}
          ${renderComingUpCardHTML()}
        </div>
      </div>
    </section>
  `;

  let slideIdx = 0;
  const setSlide = (idx: number) => {
    slideIdx = (idx + p.gallery.length) % p.gallery.length;
    const img = document.getElementById('pdMainImg') as HTMLImageElement | null;
    const cap = document.getElementById('pdImgCaption');
    if (img) {
      img.src = p.gallery[slideIdx].src;
      img.alt = p.gallery[slideIdx].alt;
    }
    if (cap) cap.textContent = p.gallery[slideIdx].alt;
    mount.querySelectorAll<HTMLButtonElement>('#pdThumbs .detail-thumb').forEach((th, i) => {
      th.classList.toggle('active', i === slideIdx);
    });
  };

  document.getElementById('pdPrev')?.addEventListener('click', () => setSlide(slideIdx - 1));
  document.getElementById('pdNext')?.addEventListener('click', () => setSlide(slideIdx + 1));
  document.getElementById('pdThumbs')?.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-slide]');
    if (btn) setSlide(parseInt(btn.getAttribute('data-slide') || '0', 10));
  });

  const form = document.getElementById('projectLandingForm') as HTMLFormElement | null;
  const statusEl = document.getElementById('plStatus');
  const submitBtn = document.getElementById('plSubmitBtn') as HTMLButtonElement | null;
  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      submitWeb3Form({
        formEl: form,
        submitBtn,
        defaultBtnText: 'REQUEST A CALLBACK',
        statusEl,
        formSource: `Project Landing Page: ${p.title}`,
        subject: `Enquiry for ${p.title} — Chaudhary Developers`,
        fields: {
          name: (document.getElementById('plName') as HTMLInputElement).value.trim(),
          phone: (document.getElementById('plPhone') as HTMLInputElement).value.trim(),
          interested_property: getPropertySelectValue(p),
          message: (document.getElementById('plMsg') as HTMLInputElement).value.trim(),
          requireMessage: false,
        },
      });
    });
  }
}

function initContactPageForm(): void {
  const form = document.getElementById('contactPageForm') as HTMLFormElement | null;
  const statusEl = document.getElementById('cpStatus');
  const submitBtn = document.getElementById('cpSubmitBtn') as HTMLButtonElement | null;
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitWeb3Form({
      formEl: form,
      submitBtn,
      defaultBtnText: 'SEND ENQUIRY',
      statusEl,
      formSource: 'Dedicated Contact Us Page (/contact)',
      subject: 'New Contact Enquiry — Chaudhary Developers',
      fields: {
        name: (document.getElementById('cpName') as HTMLInputElement).value.trim(),
        phone: (document.getElementById('cpPhone') as HTMLInputElement).value.trim(),
        email: (document.getElementById('cpEmail') as HTMLInputElement).value.trim(),
        interested_in: (document.getElementById('cpInterest') as HTMLSelectElement).value,
        preferred_budget: (document.getElementById('cpBudget') as HTMLSelectElement).value,
        message: (document.getElementById('cpMsg') as HTMLTextAreaElement).value.trim(),
        requireMessage: true,
      },
    });
  });
}

function initBlogPage(): void {
  const directorMount = document.getElementById('directorPortfolioMount');
  if (directorMount) {
    directorMount.innerHTML = `
      <div class="director-card">
        <div class="director-photo-frame">
          <img src="${DIRECTOR_INFO.photoUrl}" alt="${DIRECTOR_INFO.name} — ${DIRECTOR_INFO.role}" />
          <div class="director-photo-badge">
            <strong>${DIRECTOR_INFO.name}</strong>
            <span>${DIRECTOR_INFO.role}</span>
          </div>
        </div>
        <div>
          <span class="cd-kicker">Founder &amp; Director Portfolio</span>
          <h2 class="cd-heading" style="font-size:clamp(26px, 3vw, 40px);">Meet <span class="accent">${DIRECTOR_INFO.name}</span></h2>
          <p class="cd-lead" style="margin-top:14px;">${DIRECTOR_INFO.bio}</p>

          <div class="director-stats">
            <div class="director-stat">
              <strong>${DIRECTOR_INFO.experienceYears}</strong>
              <span>Working in Real Estate Development</span>
            </div>
            <div class="director-stat">
              <strong>${DIRECTOR_INFO.flatsDelivered}</strong>
              <span>Residential Flats Delivered</span>
            </div>
            <div class="director-stat">
              <strong>${DIRECTOR_INFO.housesDelivered}</strong>
              <span>Independent Houses Built</span>
            </div>
            <div class="director-stat">
              <strong>${DIRECTOR_INFO.plotsDelivered}</strong>
              <span>Plots Successfully Delivered</span>
            </div>
          </div>

          <ul class="detail-list" style="margin-bottom:20px;">
            ${DIRECTOR_INFO.highlights.map((item) => `<li>${item}</li>`).join('')}
          </ul>

          <div class="director-direct-box">
            <div>
              <small style="display:block; font-size:11px; font-weight:600; letter-spacing:0.12em; text-transform:uppercase; color:#705448;">Director's Direct Number</small>
              <a href="${DIRECTOR_INFO.phoneTel}" style="font-family:'Outfit',sans-serif; font-size:24px; font-weight:600; color:#38251F;">${DIRECTOR_INFO.phoneDisplay}</a>
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <a class="cd-btn-gold" href="${DIRECTOR_INFO.phoneTel}">Call Director</a>
              <a class="cd-btn-outline" target="_blank" rel="noopener noreferrer" href="${DIRECTOR_INFO.waBase}Hello%20Vipin%20Singh%20ji%2C%20I%20would%20like%20to%20discuss%20a%20property%20with%20Chaudhary%20Developers.">WhatsApp Director</a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  const blogMount = document.getElementById('blogArticlesMount');
  const blogModal = document.getElementById('blogModal');
  const bmTitle = document.getElementById('bmTitle');
  const bmCategory = document.getElementById('bmCategory');
  const bmBody = document.getElementById('bmBody');
  const bmCloseBtn = document.getElementById('bmCloseBtn');

  if (blogMount) {
    blogMount.innerHTML = BLOG_POSTS.map(
      (post) => `
        <article class="blog-card">
          <div class="blog-card-media">
            <img src="${post.image}" alt="${post.imageAlt}" loading="lazy" />
          </div>
          <div class="blog-card-body">
            <div class="blog-meta">
              <span>${post.category}</span>
              <span>${post.date} • ${post.readTime}</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
            <div style="display:flex; flex-wrap:wrap; gap:10px; margin-top:auto; padding-top:8px;">
              <button type="button" class="cd-btn-gold" data-open-article="${post.id}">Read Full Article</button>
              <a class="cd-btn-outline" href="${post.ctaHref}">${post.ctaLabel}</a>
            </div>
          </div>
        </article>
      `
    ).join('');

    blogMount.addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-open-article]');
      if (!btn || !blogModal || !bmBody || !bmTitle || !bmCategory) return;
      const post = BLOG_POSTS.find((item) => item.id === btn.getAttribute('data-open-article'));
      if (!post) return;
      bmCategory.textContent = `${post.category} • ${post.readTime}`;
      bmTitle.textContent = post.title;
      bmBody.innerHTML = `
        <div class="detail-gallery-main" style="max-height:380px;">
          <img src="${post.image}" alt="${post.imageAlt}" style="object-fit:cover; object-position:center 25%;" />
        </div>
        <div style="display:flex; flex-direction:column; gap:14px; font-size:14.5px; line-height:1.75; color:#38251F;">
          ${post.body.map((p) => `<p>${p}</p>`).join('')}
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a class="cd-btn-gold" href="${post.ctaHref}">${post.ctaLabel}</a>
          <button type="button" class="cd-btn-outline" data-open-lead="General Enquiry">Book a Site Visit</button>
        </div>
      `;
      blogModal.classList.add('open');
      blogModal.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    });
  }

  const closeBlogModal = () => {
    if (!blogModal) return;
    blogModal.classList.remove('open');
    document.body.style.overflow = '';
  };

  bmCloseBtn?.addEventListener('click', closeBlogModal);
  blogModal?.addEventListener('click', (e) => {
    if (e.target === blogModal) closeBlogModal();
  });
}

function initReviewsPage(): void {
  const grid = document.getElementById('googleReviewsGrid');
  if (!grid) return;

  grid.innerHTML = TESTIMONIALS.map(
    (t) => `
      <article class="testi-card">
        <div class="testi-stars">
          <span aria-label="${t.rating} out of 5 stars">★★★★★</span>
          <small>${t.dateLabel}</small>
        </div>
        <p class="testi-quote">“${t.quote}”</p>
        <div class="testi-author">
          <strong>${t.name}</strong>
          <span>${t.project} • ${t.city}</span>
        </div>
      </article>
    `
  ).join('');
}

function initReferralPage(): void {
  const form = document.getElementById('referralPageForm') as HTMLFormElement | null;
  const statusEl = document.getElementById('rpStatus');
  const submitBtn = document.getElementById('rpSubmitBtn') as HTMLButtonElement | null;
  if (!form || !statusEl) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const referrerName = (document.getElementById('rpYourName') as HTMLInputElement).value.trim();
    const referrerPhone = (document.getElementById('rpYourPhone') as HTMLInputElement).value.trim();
    const buyerName = (document.getElementById('rpBuyerName') as HTMLInputElement).value.trim();
    const buyerPhone = (document.getElementById('rpBuyerPhone') as HTMLInputElement).value.trim();
    const project = (document.getElementById('rpProject') as HTMLSelectElement).value;
    const message = (document.getElementById('rpMsg') as HTMLTextAreaElement).value.trim();

    if (!referrerName || referrerName.length < 2) {
      showFormStatus(statusEl, '<strong>Required:</strong> Please enter your full name.', 'is-error');
      return;
    }
    if (!isValidIndianMobile(referrerPhone)) {
      showFormStatus(
        statusEl,
        '<strong>Valid Mobile Required:</strong> Please enter your valid 10-digit Indian mobile number.',
        'is-error'
      );
      return;
    }

    submitWeb3Form({
      formEl: form,
      submitBtn,
      defaultBtnText: 'REGISTER REFERRAL',
      statusEl,
      formSource: 'Referral Program Page (/referral)',
      subject: 'New Referral Program Registration — Chaudhary Developers',
      fields: {
        name: buyerName,
        phone: buyerPhone,
        referrer_name: referrerName,
        referrer_phone: referrerPhone,
        interested_property: project,
        message: message || `Referred by ${referrerName} (+91 ${normalizeIndianMobile(referrerPhone)}).`,
        requireMessage: false,
      },
      onSuccess: () => {
        showFormStatus(
          statusEl,
          `<strong>Referral Registered!</strong> Thank you, ${referrerName}. Our team will coordinate the visit for ${buyerName} and track your referral reward.`,
          'is-success'
        );
      },
    });
  });
}

export interface PageMountOptions {
  activeNav: 'home' | 'about' | 'projects' | 'blog' | 'referral' | 'reviews' | 'contact' | 'privacy';
  pageType: 'about' | 'projects' | 'blog' | 'referral' | 'reviews' | 'contact' | 'project-detail';
  projectSlug?: string;
}

function renderFloatActionsHTML(): string {
  return `
    <div class="cd-float-actions" aria-label="Quick Contact Actions">
      <a
        class="cd-float-btn cd-float-btn--wa"
        href="${SITE_INFO.waBase}Hello%20Chaudhary%20Developers%2C%20I%20would%20like%20property%20details%20and%20a%20site%20visit."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.47 0 .1 5.37.1 11.96c0 2.11.55 4.17 1.6 5.98L0 24l6.23-1.63a11.9 11.9 0 0 0 5.82 1.49h.01c6.59 0 11.96-5.37 11.96-11.96 0-3.19-1.24-6.19-3.5-8.42ZM12.06 21.84h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.7.97.99-3.6-.24-.37a9.87 9.87 0 0 1-1.51-5.29c0-5.45 4.44-9.89 9.89-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.9 9.88Zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.08-.8.37-.27.3-1.05 1.02-1.05 2.49s1.07 2.89 1.22 3.09c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z"/>
        </svg>
        <span>WhatsApp</span>
      </a>
      <a class="cd-float-btn cd-float-btn--call" href="${SITE_INFO.phoneTel}" aria-label="Call Chaudhary Developers">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92Z"/>
        </svg>
        <span>Call Now</span>
      </a>
    </div>
  `;
}

export function initSubPage(options: PageMountOptions): void {
  inject();
  injectGoogleAnalytics();

  const headerMount = document.getElementById('siteHeaderMount');
  if (headerMount) headerMount.innerHTML = renderHeader(options.activeNav);

  const footerMount = document.getElementById('siteFooterMount');
  if (footerMount) footerMount.innerHTML = renderFooter();

  if (!document.querySelector('.cd-float-actions')) {
    document.body.insertAdjacentHTML('beforeend', renderFloatActionsHTML());
  }

  setupLeadPopup();
  if (!cachedWeb3FormsKey) {
    resolveWeb3FormsKey();
  }

  if (options.pageType === 'projects') {
    initProjectsDirectory();
  } else if (options.pageType === 'blog') {
    initBlogPage();
  } else if (options.pageType === 'referral') {
    initReferralPage();
  } else if (options.pageType === 'reviews') {
    initReviewsPage();
  } else if (options.pageType === 'project-detail' && options.projectSlug) {
    initProjectDetailLanding(options.projectSlug);
  } else if (options.pageType === 'contact') {
    initContactPageForm();
  }
}
