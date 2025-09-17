// tests/homepage.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Homepage @localhost:3000', () => {

  test('Navbar screenshot', async ({ page }) => {
    await page.goto('/');

    const navbar = page.locator('header, nav, .container.relative.flex').first();

    await expect(navbar).toBeVisible();

    await navbar.screenshot({ path: 'screenshots/@localhost-navbar.png' });
  });

    test('Section pertama (hero) validation + screenshot', async ({ page }) => {
    await page.goto('/');

    const heroSection = page.locator('section').first();
    await expect(heroSection).toBeVisible();

    await expect(
      heroSection.getByRole('heading', { name: /Digital solutions that set you apart/i })
    ).toBeVisible();

    await expect(
      heroSection.locator('p', { hasText: /Ready to break the mold\?/i })
    ).toBeVisible();

    const cta = heroSection.getByRole('link', { name: /Our expertise/i });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', /services/);

    const heroImage = heroSection.getByRole('img', { name: /Orange Rocket/i });
    await expect(heroImage).toBeVisible();
    await expect(heroImage).toHaveAttribute('src', /RAKET_VERVEN/i);

    await heroSection.screenshot({ path: 'screenshots/@localhost-section-1.png' });
  });

test('Section 2 validation + screenshot', async ({ page }) => {
    await page.goto('/');

    const section2 = page.locator('section').nth(1);
    await expect(section2).toBeVisible();

    await expect(
      section2.getByRole('heading', { name: /Without amazing people, no exceptional results/i })
    ).toBeVisible();

    await expect(
      section2.locator('p', { hasText: /We are your strategic partner/i })
    ).toBeVisible();

    const aboutCTA = section2.getByRole('link', { name: /About us/i });
    await expect(aboutCTA).toBeVisible();
    await expect(aboutCTA).toHaveAttribute('href', /about-us/);

    await section2.screenshot({ path: 'screenshots/@localhost-section-2.png' });
  });

  test('section 3', async({page}) => {
    await page.goto('/');

    const section3 = page.locator('section').nth(2);
    const service = section3.locator('h5'); 
    const count = await service.count()

    await expect(section3).toBeVisible();

    await expect(
      section3.getByRole('heading', { name: /Whatever your challenge, our services got you covered/i })
    ).toBeVisible();

    expect(count).toBeGreaterThan(0);
    console.log(`jumlah layanan di section : ${count}`)

    for(let i = 0; i < count; i++){
      const serviceHeading = service.nth(i);
      await expect(serviceHeading).toBeVisible()

      console.log(`Layanan ke-${i + 1}: ${await serviceHeading.innerText}`)
    }

    await section3.screenshot({path: 'screenshots/@localhost-section-3.png'})
  })

  test('Section 4 - Cases carousel validation + screenshot', async ({ page }) => {
    await page.goto('/');

    const denyButton = page.getByRole('button', {name: 'No thanks'})

    await denyButton.click()

    await expect(denyButton).toBeHidden();

    
    const casesSection = page.locator('section').filter({
      has: page.getByRole('heading', { name: /Cases we love talking about/i })
    }).first();

    await expect(casesSection).toBeVisible();

    await expect(
      casesSection.getByRole('heading', { name: /Cases we love talking about/i })
    ).toBeVisible();

    await expect(
      casesSection.locator('p', { hasText: /Heard of a business that transforms unique business challenges/i })
    ).toBeVisible();

    const allCasesCTA = casesSection.getByRole('link', { name: /All cases/i });
    await expect(allCasesCTA).toBeVisible();
    await expect(allCasesCTA).toHaveAttribute('href', '/en-NL/cases');

    const caseCards = casesSection.locator('[role="group"][aria-roledescription="slide"]');
    
    await expect(caseCards.first()).toBeVisible();
    
    const allCards = await caseCards.all();
    const count = allCards.length;

    expect(count).toBeGreaterThan(0);
    console.log(`Jumlah card case: ${count}`);

    for (let i = 0; i < count; i++) {
      const card = allCards[i];
      
      await expect(card).toBeVisible();

      const cardImage = card.locator('img').first();
      await expect(cardImage).toBeVisible();
      
      const imageSrc = await cardImage.getAttribute('src');
      expect(imageSrc).toContain('PFSCM-img-exp');

      const caseTitle = card.locator('h4').first();
      await expect(caseTitle).toBeVisible();
      
      const titleText = await caseTitle.innerText();
      expect(titleText).toMatch(/^\[\d+\]/);
      console.log(`Case ${i + 1}: ${titleText}`);

      const titleLink = caseTitle.locator('a').first();
      await expect(titleLink).toBeVisible();
      
      const titleHref = await titleLink.getAttribute('href');
      expect(titleHref).toContain('/cases/pfscm');

      const arrowLinks = card.locator('a[href*="cases"]');
      const arrowLink = arrowLinks.last();
      await expect(arrowLink).toBeVisible();
      
      const arrowHref = await arrowLink.getAttribute('href');
      expect(arrowHref).toContain('/cases/pfscm');
    }

    const prevButtons = casesSection.getByRole('button', { name: /Previous slide/i });
    const nextButtons = casesSection.getByRole('button', { name: /Next slide/i });
    
    await expect(prevButtons.first()).toBeVisible();
    await expect(nextButtons.first()).toBeVisible();

    const allPrevButtons = await prevButtons.all();
    const allNextButtons = await nextButtons.all();

    expect(allPrevButtons.length).toBeGreaterThan(0);
    expect(allNextButtons.length).toBeGreaterThan(0);

    console.log(`Jumlah tombol Previous: ${allPrevButtons.length}`);
    console.log(`Jumlah tombol Next: ${allNextButtons.length}`);

    await casesSection.scrollIntoViewIfNeeded();
    
    await page.addStyleTag({ content: 'header { display: none !important; }' });
    await casesSection.screenshot({ path: 'screenshots/@localhost-section-4.png' });
    
    await page.addStyleTag({ content: 'header { display: flex !important; }' });
  });

test('Section 5 - Insights validation + screenshot', async ({ page }) => {
  await page.goto('/');

  const denyButton = page.getByRole('button', {name: 'No thanks'})

  await denyButton.click()

  await expect(denyButton).toBeHidden();


  const insightsSection = page.locator('section').filter({
    has: page.locator('.font-crater', { hasText: /^Insights$/i })
  }).first();

  await expect(insightsSection).toBeVisible();
  await insightsSection.scrollIntoViewIfNeeded();

  const insightsHeading = insightsSection.locator('.font-crater', { hasText: /^Insights$/i });
  await expect(insightsHeading).toBeVisible();

  const cards = insightsSection.locator('a[href]').filter({
    has: page.locator('.badge')
  });
  
  const totalCards = await cards.count();
  expect(totalCards).toBeGreaterThan(0);
  console.log(`Total cards found: ${totalCards}`);

  let eventCount = 0;
  let webinarCount = 0;
  let eventIndices: number[] = [];
  let webinarIndices: number[] = [];

  for (let i = 0; i < totalCards; i++) {
    const card = cards.nth(i);
    await expect(card).toBeVisible();

    const badge = card.locator('.badge').first();
    await expect(badge).toBeVisible();
    
    const badgeText = (await badge.innerText()).trim().toLowerCase();
    console.log(`Card ${i + 1} badge: "${badgeText}"`);

    const heading = card.getByRole('heading').first();
    await expect(heading).toBeVisible();
    const headingText = await heading.innerText();
    console.log(`Card ${i + 1} heading: "${headingText}"`);

    const href = await card.getAttribute('href');
    expect(href, `Card #${i + 1} harus punya href`).toBeTruthy();
    console.log(`Card ${i + 1} href: ${href}`);

    const cardImage = card.getByRole('img').first();
    await expect(cardImage).toBeVisible();

    const minReadText = card.locator('p', { hasText: /min read/i }).first();
    await expect(minReadText).toBeVisible();

    if (badgeText === 'event') {
      eventCount++;
      eventIndices.push(i);
      
      expect(href!).toMatch(/\/en-NL\/events\/[^/]+$/);
      
      expect(headingText).toMatch(/Welcome to Mendix/i);
      
    } else if (badgeText === 'webinar') {
      webinarCount++;
      webinarIndices.push(i);
      
      expect(href!).toMatch(/\/en-NL\/webinars\/[^/]+$/);
      
      expect(headingText).toMatch(/This is Test post/i);
      
    } else {
      throw new Error(`Badge tidak dikenali pada card #${i + 1}: "${badgeText}". Expected: "event" atau "webinar"`);
    }
  }

    expect(eventCount).toBeGreaterThan(0);
    expect(webinarCount).toBeGreaterThan(0);

    console.log(`Event cards: ${eventCount} (indices: ${eventIndices.join(', ')})`);
    console.log(`Webinar cards: ${webinarCount} (indices: ${webinarIndices.join(', ')})`);

    if (eventIndices.length > 0 && webinarIndices.length > 0) {
      const lastEventIndex = Math.max(...eventIndices);
      const firstWebinarIndex = Math.min(...webinarIndices);
      
      expect(lastEventIndex, 
        `Event terakhir (index ${lastEventIndex}) harus muncul sebelum Webinar pertama (index ${firstWebinarIndex})`
      ).toBeLessThan(firstWebinarIndex);
    }

    await page.addStyleTag({ content: 'header { display: none !important; }' });
    await insightsSection.screenshot({ 
      path: 'screenshots/@localhost-section-5.png',
    });
    
    await page.addStyleTag({ content: 'header { display: flex !important; }' });
    
    console.log('Section 5 validation completed successfully');
  });

  test('section 6', async({page}) => {
    await page.goto('/')

    const denyButton = page.getByRole('button', {name: 'No thanks'})

    await denyButton.click()

    await expect(denyButton).toBeHidden()

    const partnersSection = page.locator('section').filter({
      has: page.getByRole('heading', { name: /With these partners we realize next-gen digital solutions/i })
    }).first();

    await expect(partnersSection).toBeVisible();
    await partnersSection.scrollIntoViewIfNeeded();

    const partnersLabel = partnersSection.locator('p', { hasText: /^Partners$/i });
    await expect(partnersLabel).toBeVisible();

    const mainHeading = partnersSection.getByRole('heading', { 
      name: /With these partners we realize next-gen digital solutions/i 
    });
    await expect(mainHeading).toBeVisible();

    const allPartnersCTA = partnersSection.getByRole('link', { name: /All partners/i });
    await expect(allPartnersCTA).toBeVisible();
    await expect(allPartnersCTA).toHaveAttribute('href', '/en-NL/partners');

    const carouselRegion = partnersSection.locator('[role="region"][aria-roledescription="carousel"]');
    await expect(carouselRegion).toBeVisible();

    const partnerCards = carouselRegion.locator('[role="group"][aria-roledescription="slide"]');
    await expect(partnerCards.first()).toBeVisible();
    
    const totalCards = await partnerCards.count();
    expect(totalCards).toBeGreaterThan(0);
    console.log(`Total partner cards: ${totalCards}`);

    const expectedCategories = [
      { name: /Process Automation/i, partners: ['Camunda', 'UiPath', 'Workato'] },
      { name: /App Development/i, partners: ['OutSystems', 'Mendix', 'Thinkwise'] },
      { name: /Cloud platforms/i, partners: ['Leafcloud', 'Google Cloud', 'Amazon Web Services'] },
      { name: /Data & Content/i, partners: ['Snowflake', 'Alfresco', 'Glean'] },
      { name: /AI-driven solutions/i, partners: ['Chatlayer'] }, // Special case: logo only
      { name: /Headless CMS/i, partners: ['Contentful', 'Storyblok', 'Contentstack'] },
      { name: /E-commerce/i, partners: ['Intershop', 'Shopware'] },
      { name: /Commerce Optimization/i, partners: ['Propeller', 'Tweakwise', 'Commercetools'] },
      { name: /DXP/i, partners: ['Bloomreach', 'Sitecore'] }
    ];

    const foundCategories: string[] = [];

    for (let i = 0; i < totalCards; i++) {
      const card = partnerCards.nth(i);
      await expect(card).toBeVisible();

      const categoryHeading = card.locator('h5');
      await expect(categoryHeading).toBeVisible();
      
      const categoryText = await categoryHeading.innerText();
      foundCategories.push(categoryText);
      console.log(`Card ${i + 1} - Category: "${categoryText}"`);

      const matchedCategory = expectedCategories.find(cat => cat.name.test(categoryText));
      expect(matchedCategory, `Category "${categoryText}" tidak ditemukan dalam daftar yang diharapkan`).toBeTruthy();

      if (matchedCategory) {
        if (/AI-driven solutions/i.test(categoryText)) {
          const chatlayerLogo = card.locator('img[alt="Chatlayer"]');
          await expect(chatlayerLogo).toBeVisible();
          
          const logoSrc = await chatlayerLogo.getAttribute('src');
          expect(logoSrc).toContain('Chatlayer');
          console.log(`  - Found Chatlayer logo: ${logoSrc}`);
          
          const chatlayerLink = card.locator('a[href="/en-NL/partners/chatlayer"]');
          await expect(chatlayerLink).toBeVisible();
          
        } else {
          const partnerLinks = card.locator('a[href*="/partners/"]');
          const partnerCount = await partnerLinks.count();
          
          expect(partnerCount).toBe(matchedCategory.partners.length);
          console.log(`  - Found ${partnerCount} partner links`);

          for (let j = 0; j < partnerCount; j++) {
            const partnerLink = partnerLinks.nth(j);
            await expect(partnerLink).toBeVisible();
            
            const partnerText = await partnerLink.innerText();
            const href = await partnerLink.getAttribute('href');
            
            const expectedPartner = matchedCategory.partners[j];
            expect(partnerText.trim()).toBe(expectedPartner);
            
            expect(href).toMatch(/\/en-NL\/partners\/[^/]+$/);
            
            console.log(`    Partner ${j + 1}: "${partnerText}" -> ${href}`);
          }
        }
      }
    }

    expect(foundCategories.length).toBe(expectedCategories.length);
    console.log(`All ${expectedCategories.length} partner categories validated successfully`);

    const prevButton = partnersSection.getByRole('button', { name: /Previous slide/i });
    const nextButton = partnersSection.getByRole('button', { name: /Next slide/i });

    await expect(prevButton).toBeVisible();
    await expect(nextButton).toBeVisible();

    const prevDisabled = await prevButton.isDisabled();
    console.log(`Previous button disabled: ${prevDisabled}`);

    const nextDisabled = await nextButton.isDisabled();
    if (!nextDisabled) {
      await nextButton.click();
      await page.waitForTimeout(500);
      console.log('Successfully clicked next button');
    }

    await page.addStyleTag({ content: 'header { display: none !important; }' });
    await partnersSection.screenshot({ 
      path: 'screenshots/@localhost-section-6.png',
    });
    
    await page.addStyleTag({ content: 'header { display: flex !important; }' });
    
    console.log('Section 6 - Partners validation completed successfully');
  });


  test('Section 7 - Contact Form validation + screenshot', async ({ page }, testInfo) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const denyButton = page.getByRole('button', { name: /no thanks/i });
    if (await denyButton.isVisible()) {
      await denyButton.click();
      await expect(denyButton).toBeHidden();
    }

    const contactSection = page.locator('section:has(.form-holder)').first();
    await expect(contactSection).toBeVisible();
    await contactSection.scrollIntoViewIfNeeded();

    const backgroundHeading = contactSection.locator('.font-crater', { hasText: /ready to transform\?/i });
    await expect(backgroundHeading).toBeVisible();

    const mainHeading = contactSection.getByRole('heading', { name: /ready to transform\?/i, level: 1 });
    await expect(mainHeading).toBeVisible();

    const phoneCallText = contactSection.locator('p', { hasText: /fill in the form or give us a call:/i });
    await expect(phoneCallText).toBeVisible();

    const phoneLink = contactSection.locator('a[href="tel:+31(0)307670189"]');
    await expect(phoneLink).toBeVisible();
    await expect(phoneLink).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(phoneLink).toHaveAttribute('target', '_blank');
    await expect(phoneLink.locator('span')).toHaveText('+31 (0) 30 76 70 189');

    const contactForm = contactSection.locator('form.w-full');
    await expect(contactForm).toBeVisible();


    const emailRow = contactForm.locator('div.mb-3\\.5').first();
    const emailField = emailRow.locator('input[name="email"]');
    await expect(emailField).toBeVisible();
    await expect(emailField).toHaveAttribute('aria-required', 'true');
    await expect(emailField).toHaveAttribute('type', 'text');
    await expect(emailRow.locator('label span.text-error')).toHaveText('*');

    const nameRow = contactForm.locator('div.mb-3\\.5').nth(1);
    const firstNameField = nameRow.locator('input[name="firstname"]');
    const lastNameField  = nameRow.locator('input[name="lastname"]');
    await expect(firstNameField).toBeVisible();
    await expect(firstNameField).toHaveAttribute('aria-required', 'false');
    await expect(firstNameField).toHaveAttribute('type', 'text');
    await expect(lastNameField).toBeVisible();
    await expect(lastNameField).toHaveAttribute('aria-required', 'false');
    await expect(lastNameField).toHaveAttribute('type', 'text');

    const contactRow = contactForm.locator('div.mb-3\\.5').nth(2);
    const phoneField = contactRow.locator('input[name="phone"]');
    const jobFunctionField = contactRow.locator('input[name="job_function"]');
    await expect(phoneField).toBeVisible();
    await expect(phoneField).toHaveAttribute('aria-required', 'false');
    await expect(phoneField).toHaveAttribute('type', 'text');
    await expect(jobFunctionField).toBeVisible();
    await expect(jobFunctionField).toHaveAttribute('aria-required', 'false');
    await expect(jobFunctionField).toHaveAttribute('type', 'text');

    const messageRow = contactForm.locator('div.mb-3\\.5').nth(3);
    const messageField = messageRow.locator('textarea[name="message"]');
    await expect(messageField).toBeVisible();
    await expect(messageField).toHaveAttribute('aria-required', 'false');
    await expect(messageField).toHaveClass(/min-h-\[17rem\]/);

    const privacySection = contactForm.locator('div.mb-10'); 
    await expect(privacySection).toBeVisible();

    await expect(
      privacySection.locator('p', { hasText: /incentro is committed to protecting and respecting your privacy/i })
    ).toBeVisible();

    const communicationCheckbox = privacySection.locator('input[name="communicationCheckbox-7414347"]');
    await expect(communicationCheckbox).toBeVisible();
    await expect(communicationCheckbox).toHaveAttribute('type', 'checkbox');
    await expect(communicationCheckbox).toHaveClass(/sr-only/);
    const communicationLabel = privacySection.locator('label', { hasText: /i agree to receive other communications from incentro/i });
    await expect(communicationLabel).toBeVisible();

    await expect(
      privacySection.locator('p', { hasText: /to send you this information, we need to save your personal details/i })
    ).toBeVisible();

    const consentCheckbox = privacySection.locator('input[name="consentToProcess"]');
    await expect(consentCheckbox).toBeVisible();
    await expect(consentCheckbox).toHaveAttribute('type', 'checkbox');
    await expect(consentCheckbox).toHaveClass(/sr-only/);
    const consentLabel = privacySection.locator('label', { hasText: /i agree to allow incentro to store and process my personal data/i });
    await expect(consentLabel).toBeVisible();

    const submitButton = contactForm.locator('div.submit-holder button[type="submit"]');
    await expect(submitButton).toBeVisible();
    await expect(submitButton).toHaveClass(/bg-incentronaut/);
    await expect(submitButton).toHaveClass(/border-incentronaut/);
    await expect(submitButton).toHaveClass(/text-sunlight/);
    await expect(submitButton.locator('span')).toHaveText('Submit');

    await emailField.fill('test@example.com');
    await firstNameField.fill('John');
    await lastNameField.fill('Doe');
    await phoneField.fill('+31612345678');
    await jobFunctionField.fill('Developer');
    await messageField.fill('This is a test message for the contact form validation.');

    await expect(emailField).toHaveValue('test@example.com');
    await expect(firstNameField).toHaveValue('John');
    await expect(lastNameField).toHaveValue('Doe');
    await expect(phoneField).toHaveValue('+31612345678');
    await expect(jobFunctionField).toHaveValue('Developer');
    await expect(messageField).toHaveValue('This is a test message for the contact form validation.');

    await communicationLabel.click();
    await consentLabel.click();
    await expect(communicationCheckbox).toBeChecked();
    await expect(consentCheckbox).toBeChecked();

    await communicationLabel.click();
    await expect(communicationCheckbox).not.toBeChecked();
    await communicationLabel.click();
    await expect(communicationCheckbox).toBeChecked();

    const marsBackground = contactSection.locator('div.bg-mars');
    await expect(marsBackground).toBeVisible();
    await expect(marsBackground).toHaveClass(/text-sunlight/);

    await page.addStyleTag({ content: 'header { display: none !important; }' });
    await contactSection.screenshot({ path: 'screenshots/@localhost-section-7.png' });
    await page.addStyleTag({ content: 'header { display: flex !important; }' });
  });

  test('Footer validation + screenshot (simplified)', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });

    const denyButton = page.getByRole('button', { name: /no thanks/i });
    if (await denyButton.isVisible()) {
      await denyButton.click();
      await expect(denyButton).toBeHidden();
    }

    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));

    const footer = page.getByRole('contentinfo');
    await expect(footer).toBeVisible();

    await expect(footer.getByText('Check our newsletter', { exact: true })).toBeVisible();

    const form = footer.locator('form').first();
    await expect(form).toBeVisible();

    const email = form.locator('input[name="email"]');
    await expect(email).toBeVisible();
    await expect(email).toHaveAttribute('type', 'text');
    await expect(email).toHaveAttribute('aria-required', 'true');
    await expect(email).toHaveAttribute('placeholder', /E-mail/i);

    await email.fill('test@example.com');
    await expect(email).toHaveValue('test@example.com');

    const termsCheckbox = form.locator('input[type="checkbox"][name="communicationCheckbox-2558737"]');
    await expect(termsCheckbox).toBeVisible();

    const subscribeBtn = form.getByRole('button', { name: /subscribe/i });
    await expect(subscribeBtn).toBeVisible();

    await expect(footer.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/en-NL/services');
    await expect(footer.getByRole('link', { name: 'Partners' })).toHaveAttribute('href', '/en-NL/partners');
    await expect(footer.getByRole('link', { name: 'Industries' })).toHaveAttribute('href', '/en-NL/industries');
    await expect(footer.getByRole('link', { name: 'Cases' })).toHaveAttribute('href', '/en-NL/cases');
    await expect(footer.getByRole('link', { name: 'About us' })).toHaveAttribute('href', '/en-NL/about-us');
    await expect(footer.getByRole('link', { name: 'Our offices' })).toHaveAttribute('href', '/en-NL/offices');

    await expect(footer.locator('svg').first()).toBeVisible();
    await expect(footer.locator('hr').first()).toBeVisible();

    await expect(footer.getByText(/© 1995 - 2025 Incentro/i)).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/en-NL/privacy-policy');
    await expect(footer.getByRole('link', { name: 'Cookie Policy' })).toHaveAttribute('href', '/en-NL/cookie-policy');

    const social = (href: string) => footer.locator(`a[href="${href}"]`).first();
    await expect(social('https://www.linkedin.com/company/incentro/posts/?feedView=all')).toBeVisible();
    await expect(social('https://www.facebook.com/IncentroES')).toBeVisible();
    await expect(social('https://www.instagram.com/incentroes/')).toBeVisible();
    await expect(social('https://www.youtube.com/@Incentro')).toBeVisible();
    await expect(social('https://x.com/IncentroES')).toBeVisible();

    await page.addStyleTag({ content: 'header { display: none !important; }' });
    await footer.screenshot({ path: 'screenshots/@localhost-footer.png' });
    await page.addStyleTag({ content: 'header { display: flex !important; }' });
});

  test('Full homepage screenshot', async ({ page }) => {
    await page.goto('/');

    await page.screenshot({ path: 'screenshots/@localhost-homepage.png', fullPage: true });
  });
});
