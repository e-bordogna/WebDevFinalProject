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
  },

  'GET /blog': 'PostController.index',
  'GET /blog/:id': 'PostController.show',

  'GET /new-post': 'PostController.new',
  'POST /new-post': 'PostController.create',

  'GET /edit-posts': 'PostController.editList',
  'GET /edit-posts/:id': 'PostController.edit',
  'POST /edit-posts/:id/update': 'PostController.update',
  'POST /edit-posts/:id/delete': 'PostController.destroy'
};