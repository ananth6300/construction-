// Simple in-memory database for development
let inquiries = [];
let projects = [];
let nextId = 1;

// Initialize with sample data
const initializeData = () => {
  // Sample inquiries
  inquiries = [
    {
      _id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      phone: '123-456-7890',
      address: '123 Main St, City, State',
      projectType: 'residential',
      budget: '$50,000 - $100,000',
      description: 'Looking to build a new home with modern design',
      status: 'pending',
      createdAt: new Date('2024-01-15')
    },
    {
      _id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      phone: '098-765-4321',
      address: '456 Oak Ave, Town, State',
      projectType: 'commercial',
      budget: '$100,000 - $200,000',
      description: 'Need to construct an office building',
      status: 'contacted',
      createdAt: new Date('2024-01-20')
    }
  ];

  // Sample projects
  projects = [
    {
      _id: '1',
      title: 'Modern Family Home',
      description: 'A beautiful modern family home with 4 bedrooms and 3 bathrooms',
      location: 'Downtown District',
      status: 'completed',
      images: ['home1.jpg', 'home2.jpg'],
      createdAt: new Date('2024-01-10')
    },
    {
      _id: '2',
      title: 'Office Complex',
      description: 'Commercial office complex with modern amenities',
      location: 'Business Park',
      status: 'ongoing',
      images: ['office1.jpg', 'office2.jpg'],
      createdAt: new Date('2024-01-05')
    }
  ];
};

// Inquiry operations
const InquiryModel = {
  find: async (filter = {}) => {
    if (filter._id) {
      return inquiries.find(inquiry => inquiry._id === filter._id);
    }
    return inquiries.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  create: async (data) => {
    const newInquiry = {
      _id: String(nextId++),
      ...data,
      createdAt: new Date()
    };
    inquiries.push(newInquiry);
    return newInquiry;
  },

  findByIdAndUpdate: async (id, update) => {
    const index = inquiries.findIndex(inquiry => inquiry._id === id);
    if (index !== -1) {
      inquiries[index] = { ...inquiries[index], ...update };
      return inquiries[index];
    }
    return null;
  },

  findByIdAndDelete: async (id) => {
    const index = inquiries.findIndex(inquiry => inquiry._id === id);
    if (index !== -1) {
      const deleted = inquiries[index];
      inquiries.splice(index, 1);
      return deleted;
    }
    return null;
  }
};

// Project operations
const ProjectModel = {
  find: async (filter = {}) => {
    if (filter._id) {
      return projects.find(project => project._id === filter._id);
    }
    return projects.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  create: async (data) => {
    const newProject = {
      _id: String(nextId++),
      ...data,
      createdAt: new Date()
    };
    projects.push(newProject);
    return newProject;
  },

  findByIdAndUpdate: async (id, update) => {
    const index = projects.findIndex(project => project._id === id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...update };
      return projects[index];
    }
    return null;
  },

  findByIdAndDelete: async (id) => {
    const index = projects.findIndex(project => project._id === id);
    if (index !== -1) {
      const deleted = projects[index];
      projects.splice(index, 1);
      return deleted;
    }
    return null;
  }
};

// Initialize data
initializeData();

module.exports = {
  InquiryModel,
  ProjectModel,
  initializeData
};
