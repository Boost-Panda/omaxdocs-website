import type { Metadata } from 'next';
import PageShell from '@/components/site/PageShell';

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description: "How omaxdocs.com works to make its website accessible to people with disabilities, and how to turn on the accessibility menu.",
};

const AccessibilityStatement = () => {
  return (
    <PageShell q="A" label="Policies" title="Accessibility Statement">
      <h2>General</h2>
      <p>
        Omaxdocs.com strives to ensure that its services are accessible to people with disabilities. Omaxdocs.com has
        invested a significant amount of resources to help ensure that its website is made easier to use and more
        accessible for people with disabilities, with the strong belief that every person has the right to live with
        dignity, equality, comfort and independence.
      </p>
      <h2>Accessibility on Omaxdocs.com</h2>
      <p>
        Omaxdocs.com makes available the UserWay Website Accessibility Widget that is powered by a dedicated
        accessibility server. The software allows Omaxdocs.com to improve its compliance with the Web Content
        Accessibility Guidelines (WCAG 2.0).
      </p>
      <h2>Enabling the Accessibility Menu</h2>
      <p>
        The accessibility menu on Omaxdocs.com can be enabled by clicking the accessibility menu icon that appears on
        the corner of the page. After triggering the accessibility menu, please wait a moment for the accessibility menu
        to load in its entirety.
      </p>
      <h2>Disclaimer</h2>
      <p>
        Omaxdocs.com continues its efforts to constantly improve the accessibility of its site and services in the
        belief that it is our collective moral obligation to allow seamless, accessible and unhindered use also for
        those of us with disabilities. Despite our efforts to make all pages and content on Omaxdocs.com fully
        accessible, some content may not have yet been fully adapted to the strictest accessibility standards.
      </p>
      <h2>Here For You</h2>
      <p>
        If you are experiencing difficulty with any content on Omaxdocs.com or require assistance with any part of our
        site, please contact us during normal business hours as detailed below and we will be happy to assist.
      </p>
      <h2>Contact Us</h2>
      <p>
        If you wish to report an accessibility issue, have any questions or need assistance, please contact Customer
        Support as follows: Email: <a href="mailto:frederickxrays@omaxdocs.com">frederickxrays@omaxdocs.com</a>
      </p>
    </PageShell>
  );
};

export default AccessibilityStatement;
