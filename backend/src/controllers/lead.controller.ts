import { Request, Response } from 'express'
import Lead from '../models/lead.model'

export const createLead = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.create(req.body)

    res.status(201).json({
      message: 'Lead created successfully',
      lead,
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error,
    })
  }
}

export const getLeads = async (
  req: Request,
  res: Response
) => {
  try {
    const page = Number(req.query.page) || 1

    const limit = 10

    const skip = (page - 1) * limit

    const search = req.query.search || ''

    const status = req.query.status || ''

    const source = req.query.source || ''

    const sort =
      req.query.sort === 'oldest'
        ? 1
        : -1

    const filter: any = {}

    if (status) {
      filter.status = status
    }

    if (source) {
      filter.source = source
    }

    if (search) {
      filter.$or = [
        {
          name: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          email: {
            $regex: search,
            $options: 'i',
          },
        },
      ]
    }

    const total = await Lead.countDocuments(filter)

    const leads = await Lead.find(filter)
      .sort({ createdAt: sort })
      .skip(skip)
      .limit(limit)

    res.status(200).json({
      total,
      currentPage: page,
      totalPages: Math.ceil(total / limit),
      leads,
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error,
    })
  }
}

export const getSingleLead = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.findById(req.params.id)

    if (!lead) {
      return res.status(404).json({
        message: 'Lead not found',
      })
    }

    res.status(200).json(lead)
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error,
    })
  }
}

export const updateLead = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    )

    if (!lead) {
      return res.status(404).json({
        message: 'Lead not found',
      })
    }

    res.status(200).json({
      message: 'Lead updated successfully',
      lead,
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error,
    })
  }
}

export const deleteLead = async (
  req: Request,
  res: Response
) => {
  try {
    const lead = await Lead.findByIdAndDelete(
      req.params.id
    )

    if (!lead) {
      return res.status(404).json({
        message: 'Lead not found',
      })
    }

    res.status(200).json({
      message: 'Lead deleted successfully',
    })
  } catch (error) {
    res.status(500).json({
      message: 'Server Error',
      error,
    })
  }
}