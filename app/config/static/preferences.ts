import {routes} from 'navigation/routes'
import {websiteUrl} from 'utils/links'

export interface Preference {
  title: string
  action?: 'web-view' | 'screen'
  target?: string
  push?: boolean
}

export interface PreferenceSection {
  title: string
  data: Preference[]
}

export const preferences: PreferenceSection[] = [
  {
    title: 'Account',
    data: [
      {
        title: 'Edit Profile',
        action: 'screen',
        target: routes.main.editProfile,
        push: true,
      },
      {
        title: 'Request Verified Badge',
        action: 'web-view',
        target: websiteUrl('help/request_verification'),
      },
      {
        title: 'Identity Verification',
        action: 'screen',
        target: routes.preferences.verification,
      },
      {
        title: 'Language',
        action: 'screen',
        target: routes.preferences.languages,
      },
    ],
  },
  {
    title: 'Shop',
    data: [
      {
        title: 'Payouts',
        action: 'screen',
        target: routes.preferences.payouts,
      },
      {
        title: 'Shipping',
        action: 'screen',
        target: routes.shippingPolicies.list,
      },
      {title: 'Refunds', action: 'screen', target: routes.refunds},
    ],
  },
  {
    title: 'Checkouts',
    data: [
      {
        title: 'Payment Methods',
        action: 'screen',
        target: routes.preferences.paymentMethods,
      },
      {
        title: 'Addresses',
        action: 'screen',
        target: routes.address.list,
      },
    ],
  },
  {
    title: 'Security',
    data: [
      {
        title: 'Change Password',
        action: 'screen',
        target: routes.preferences.changePassword,
      },
      {
        title: 'Change Email',
        action: 'screen',
        target: routes.preferences.changeEmail,
      },
    ],
  },
  {
    title: 'Help',
    data: [
      {
        title: 'Report A Problem',
        action: 'web-view',
        target: websiteUrl('help/report_problem'),
      },
      {
        title: 'Help Center',
        action: 'web-view',
        target: websiteUrl('help'),
      },
      {
        title: 'Disputes',
        action: 'screen',
      },
    ],
  },
  {
    title: 'Privacy',
    data: [
      {
        title: 'Blocked Accounts',
        action: 'screen',
        target: routes.preferences.blockedAccounts,
      },
      {
        title: 'Interactions',
        action: 'screen',
        target: routes.preferences.interactions,
      },
      {
        title: 'Request Data',
        action: 'web-view',
        target: websiteUrl('privacy/request_data'),
      },
    ],
  },
  {
    title: 'Other',
    data: [
      {
        title: 'About',
        action: 'web-view',
        target: websiteUrl('about'),
      },
      {
        title: 'Contact Us',
        action: 'web-view',
        target: websiteUrl('contact'),
      },
      {
        title: 'Accessibility',
        action: 'web-view',
        target: websiteUrl('info/accessibility'),
      },
      {
        title: 'Safety & Protection',
        action: 'web-view',
        target: websiteUrl('info/safety'),
      },
      {
        title: 'GDPR',
        action: 'web-view',
        target: websiteUrl('info/gdpr'),
      },
      {
        title: 'Privacy Policy',
        action: 'web-view',
        target: websiteUrl('info/privacy'),
      },
      {
        title: 'Terms & Conditions',
        action: 'web-view',
        target: websiteUrl('info/terms'),
      },
      {
        title: 'Acknowledgments',
        action: 'web-view',
        target: websiteUrl('info/acknowledgments'),
      },
    ],
  },
]
