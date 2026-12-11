module.exports = {
  attributes: {
    title: {
      type: 'string',
      required: true
    },
    content: {
      type: 'string',
      required: true
    },
    section: {
      type: 'string',
      isIn: ['overview', 'study', 'project'],
      defaultsTo: 'overview'
    }
  }
};