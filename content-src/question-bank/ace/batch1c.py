DOMAIN = "3. Deploying and Implementing a Cloud Solution"
SUB = {"3.6": "3.6 Implementing resources via infrastructure as code"}

LINKS = {
    "adc": ("Application Design Center overview | Google Cloud Documentation", "https://docs.cloud.google.com/application-design-center/docs/overview"),
}

Q = [{'sub': '3.6',
  'obj': '3.6b',
  'type': 'concept',
  'diff': 'easy',
  'services': ['Application Design Center'],
  'tags': ['ai-assisted', 'application-design-center'],
  'q': 'How does Application Design Center help platform and development teams?',
  'opts': ['It replaces IAM with a simpler permission model',
           'It stores application logs for seven years',
           'It offers shared, compliant templates to deploy',
           'It encrypts data with customer-managed keys'],
  'ci': 2,
  'rat': 'Application Design Center lets platform teams create and share templates that follow '
         'organizational standards, so developers can design and deploy applications quickly.',
  'drs': ["It doesn't replace IAM.", 'Log storage is Cloud Logging.', '', 'CMEK is configured in Cloud KMS.'],
  'summ': 'Application Design Center shares compliant templates.',
  'links': ['adc']}]
