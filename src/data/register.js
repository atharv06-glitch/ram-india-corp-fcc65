// Fields match the forms on ramindiacorp.com/register-with-us. A field is [label, type].
export const registrations = [
  {
    id: 'channel-partners',
    form: 'register-channel-partner',
    title: 'Channel Partners',
    fields: [['Company / Individual Name'], ['Contact Number', 'tel'], ['Email', 'email'], ['RERA No.'], ['PAN No.'], ['GST No.'], ['Address', 'textarea']],
  },
  {
    id: 'land-owners',
    form: 'register-land-owner',
    title: 'Land Owners',
    fields: [['Name'], ['Phone Number', 'tel'], ['Email', 'email'], ['Type of Property'], ['Area'], ['Location'], ['Address', 'textarea']],
  },
  {
    id: 'redevelopment',
    form: 'register-redevelopment',
    title: 'Redevelop Your Society',
    fields: [['Society Name'], ['Society Location'], ['Year of Construction'], ['Your Name'], ['Your Email', 'email'], ['Your Phone Number', 'tel'], ['Message', 'textarea']],
  },
  {
    id: 'vendors',
    form: 'register-vendor',
    title: 'Vendors',
    fields: [['Company Name'], ['Contact Person'], ['Email ID', 'email'], ['Phone No.', 'tel'], ['Type of Service Provided / Products Sold'], ['Tell Us More About Your Firm', 'textarea'], ['Message', 'textarea']],
  },
];
