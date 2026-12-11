const sections = ['overview', 'study', 'project'];

module.exports = {
  index: async function (req, res) {
    const posts = await Post.find().sort('createdAt ASC');

    return res.view('pages/posts/index', {
      posts,
      pageTitle: 'Blog',
      currentPage: 'posts',
      layout: 'layouts/layout'
    });
  },

  show: async function (req, res) {
    const post = await Post.findOne({ id: req.params.id });

    if (!post) return res.notFound();

    return res.view('pages/posts/show', {
      post,
      pageTitle: post.title,
      currentPage: 'posts',
      layout: 'layouts/layout'
    });
  },

  new: function (req, res) {
    return res.view('pages/posts/new', {
      pageTitle: 'Add Blog Post',
      currentPage: 'posts',
      layout: 'layouts/layout'
    });
  },

  create: async function (req, res) {
    const { title, content, section } = req.body || {};

    if (typeof title !== 'string' || typeof content !== 'string' ||
        !title.trim() || !content.trim()) {
      return res.badRequest('A title and content are required.');
    }

    if (!sections.includes(section)) {
      return res.badRequest('Choose a valid section.');
    }

    const post = await Post.create({
      title: title.trim(),
      content: content.trim(),
      section
    }).fetch();

    return res.redirect('/blog/' + post.id);
  },

  editList: async function (req, res) {
    const posts = await Post.find().sort('createdAt DESC');

    return res.view('pages/posts/edit-list', {
      posts,
      pageTitle: 'Edit Posts',
      currentPage: 'posts',
      layout: 'layouts/layout'
    });
  },

  edit: async function (req, res) {
    const post = await Post.findOne({ id: req.params.id });

    if (!post) return res.notFound();

    return res.view('pages/posts/edit', {
      post,
      pageTitle: 'Edit Blog Post',
      currentPage: 'posts',
      layout: 'layouts/layout'
    });
  },

  update: async function (req, res) {
    const { title, content, section } = req.body || {};

    if (typeof title !== 'string' || typeof content !== 'string' ||
        !title.trim() || !content.trim()) {
      return res.badRequest('A title and content are required.');
    }

    if (!sections.includes(section)) {
      return res.badRequest('Choose a valid section.');
    }

    const post = await Post.updateOne({ id: req.params.id }).set({
      title: title.trim(),
      content: content.trim(),
      section
    });

    if (!post) return res.notFound();

    return res.redirect('/blog/' + post.id);
  },

  destroy: async function (req, res) {
  await Post.destroyOne({ id: req.params.id });
  return res.redirect('/edit-posts');
}
};