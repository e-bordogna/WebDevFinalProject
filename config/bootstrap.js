module.exports.bootstrap = async function () {
  const postCount = await Post.count();

  if (postCount === 0) {
    await Post.createEach([
      {
        title: 'HTML Basics',
        content:
          'HTML gives a webpage its structure.\n\n' +
          'Headings organize content, paragraphs contain text, ' +
          'and links connect pages.\n\n' +
          'Review: What is the difference between an h1 element ' +
          'and a p element?'
      },
      {
        title: 'CSS Basics',
        content:
          'CSS controls how a webpage looks.\n\n' +
          'Selectors choose which elements to style. Properties ' +
          'such as color, padding, and margin change their appearance.\n\n' +
          'Review: What is the difference between margin and padding?'
      },
      {
        title: 'Sails Models, Views, and Controllers',
        content:
          'Models define the data stored by the application.\n\n' +
          'Views display information using EJS templates.\n\n' +
          'Controllers handle requests and connect models to views.\n\n' +
          'Review: Which part saves a submitted study-material post?'
      }
    ]);
  }
};