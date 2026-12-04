module.exports.routes = {
  'GET /': {
    view: 'pages/home',
    locals: {
      pageTitle: 'Home',
      currentPage: 'home',
      layout: 'layouts/layout'
    }
  },

  'GET /syllabus': {
    view: 'pages/syllabus',
    locals: {
      pageTitle: 'Syllabus',
      currentPage: 'syllabus',
      layout: 'layouts/layout'
    }
  },

  'GET /professor': {
    view: 'pages/professor',
    locals: {
      pageTitle: 'Professor',
      currentPage: 'professor',
      layout: 'layouts/layout'
    }
  }
};