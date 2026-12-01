
const Client = require("../models/Client");

// Create a new client
exports.createClient = async (req, res) => {
  try {
    const { name, email, phone, notes } = req.body;

    if (!name?.trim() || !email?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Client name and email are required.",
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingClient = await Client.findOne({
      therapist: req.therapistId,
      email: normalizedEmail,
    });

    if (existingClient) {
      return res.status(409).json({
        success: false,
        message: "This client already exists.",
      });
    }

    const client = await Client.create({
      therapist: req.therapistId,
      name: name.trim(),
      email: normalizedEmail,
      phone,
      notes,
    });

    res.status(201).json({
      success: true,
      message: "Client created successfully.",
      client,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get clients with search, status filter and pagination
exports.getClients = async (req, res) => {
  try {
    const { search = "", status, page = 1, limit = 10 } = req.query;

    const currentPage = Math.max(1, parseInt(page) || 1);
    const pageLimit = Math.min(100, Math.max(1, parseInt(limit) || 10));

    const filter = {
      therapist: req.therapistId,
    };

    // Filter by status
    if (["active", "inactive"].includes(status)) {
      filter.status = status;
    }

    // Search by name or email
    if (search.trim()) {
      const safeSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

      filter.$or = [
        { name: { $regex: safeSearch, $options: "i" } },
        { email: { $regex: safeSearch, $options: "i" } },
      ];
    }

    const skip = (currentPage - 1) * pageLimit;

    const [clients, totalClients] = await Promise.all([
      Client.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(pageLimit),
      Client.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      count: clients.length,
      totalClients,
      currentPage,
      totalPages: Math.ceil(totalClients / pageLimit),
      clients,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get one client
exports.getClientById = async (req, res) => {
  try {
    const client = await Client.findOne({
      _id: req.params.id,
      therapist: req.therapistId,
    });

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    res.status(200).json({
      success: true,
      client,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update client details
exports.updateClient = async (req, res) => {
  try {
    const allowedFields = ["name", "email", "phone", "notes", "status"];
    const updates = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.name !== undefined) {
      updates.name = updates.name.trim();

      if (!updates.name) {
        return res.status(400).json({
          success: false,
          message: "Client name cannot be empty.",
        });
      }
    }

    if (updates.email !== undefined) {
      updates.email = updates.email.trim().toLowerCase();

      if (!updates.email) {
        return res.status(400).json({
          success: false,
          message: "Client email cannot be empty.",
        });
      }

      const duplicateEmail = await Client.findOne({
        therapist: req.therapistId,
        email: updates.email,
        _id: { $ne: req.params.id },
      });

      if (duplicateEmail) {
        return res.status(409).json({
          success: false,
          message: "Another client already uses this email.",
        });
      }
    }

    const client = await Client.findOneAndUpdate(
      {
        _id: req.params.id,
        therapist: req.therapistId,
      },
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Client updated successfully.",
      client,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete a client
exports.deleteClient = async (req, res) => {
  try {
    const client = await Client.findOneAndDelete({
      _id: req.params.id,
      therapist: req.therapistId,
    });

    if (!client) {
      return res.status(404).json({
        success: false,
        message: "Client not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Client deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
