const prisma = require('../prismaClient');

exports.getEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({ orderBy: { date: 'asc' } });
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch community events' });
  }
};

exports.createEvent = async (req, res) => {
  try {
    const { title, description, date, location } = req.body;
    if (!title?.trim() || !description?.trim() || !date || !location?.trim()) {
      return res.status(400).json({ error: 'title, description, date, and location are required' });
    }
    const event = await prisma.event.create({
      data: { title: title.trim(), description: description.trim(), date: new Date(date), location: location.trim() }
    });
    res.status(201).json(event);
  } catch (error) {
    res.status(400).json({ error: 'Could not create event' });
  }
};

exports.getRecommendations = async (req, res) => {
  try {
    const recommendations = await prisma.recommendation.findMany({ orderBy: { createdAt: 'desc' } });
    res.json(recommendations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch local recommendations' });
  }
};

exports.createRecommendation = async (req, res) => {
  try {
    const { name, category, description } = req.body;
    if (!name?.trim() || !category?.trim() || !description?.trim()) {
      return res.status(400).json({ error: 'name, category, and description are required' });
    }
    const recommendation = await prisma.recommendation.create({
      data: { name: name.trim(), category: category.trim(), description: description.trim() }
    });
    res.status(201).json(recommendation);
  } catch (error) {
    res.status(400).json({ error: 'Could not create recommendation' });
  }
};
