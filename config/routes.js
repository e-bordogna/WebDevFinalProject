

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
}

};
