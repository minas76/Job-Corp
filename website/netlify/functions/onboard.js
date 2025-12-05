// Netlify function to accept onboarding form posts and create a Sanity memberProfile
const sanityClient = require('@sanity/client');

const client = sanityClient({
  projectId: process.env.SANITY_PROJECT_ID,
  dataset: process.env.SANITY_DATASET || 'production',
  token: process.env.SANITY_WRITE_TOKEN,
  useCdn: false
});

exports.handler = async function(event) {
  try {
    const payload = JSON.parse(event.body || '{}');
    const doc = {
      _type: 'memberProfile',
      name: payload.name,
      email: payload.email,
      linkedin: payload.linkedin,
      github: payload.github,
      portfolio: payload.portfolio,
      calendly: payload.calendly,
      notes: payload.notes || ''
    };
    const created = await client.create(doc);

    // Optionally, trigger additional automations (Zapier webhook) here.

    return {
      statusCode: 200,
      body: JSON.stringify({ok:true,id:created._id})
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({error: err.message}) };
  }
};
