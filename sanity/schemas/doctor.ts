export default {
  name: 'doctor',
  title: 'Doctor',
  type: 'document',
  fields: [
    { name: 'name', title: 'Name', type: 'string' },
    { name: 'slug', title: 'Slug', type: 'slug', options: { source: 'name' } },
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'specialty', title: 'Specialty', type: 'string' },
    { name: 'experience', title: 'Experience', type: 'string' },
    { name: 'bio', title: 'Bio', type: 'text' },
    { name: 'image', title: 'Image', type: 'image' },
    { name: 'education', title: 'Education', type: 'array', of: [{ type: 'string' }] },
    { name: 'services', title: 'Services', type: 'array', of: [{ type: 'string' }] },
    { name: 'languages', title: 'Languages', type: 'array', of: [{ type: 'string' }] },
  ]
}
