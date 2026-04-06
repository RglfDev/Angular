import { Request, Response } from 'express';
import Criminal from '../models/criminal.model';

// GET - obtener todos los criminales
export const getAllCriminals = async (req: Request, res: Response): Promise<void> => {
  try {
    const criminals = await Criminal.find();
    res.status(200).json(criminals);
  } catch (error) {
    res.status(500).json({ message: 'Error getting criminals', error });
  }
};

// GET - obtener un criminal por ID numérico
export const getCriminalById = async (req: Request, res: Response): Promise<void> => {
  try {
    const criminal = await Criminal.findOne({ id: Number(req.params.id) });
    if (!criminal) {
      res.status(404).json({ message: 'Criminal not found' });
      return;
    }
    res.status(200).json(criminal);
  } catch (error) {
    res.status(500).json({ message: 'Error getting criminal', error });
  }
};

// POST - crear un criminal
export const createCriminal = async (req: Request, res: Response): Promise<void> => {
  try {
    const criminal = new Criminal(req.body);
    const newCriminal = await criminal.save();
    res.status(201).json(newCriminal);
  } catch (error) {
    res.status(500).json({ message: 'Error creating criminal', error });
  }
};

// PUT - actualizar un criminal por ID numérico
export const updateCriminal = async (req: Request, res: Response): Promise<void> => {
  try {
    const updatedCriminal = await Criminal.findOneAndUpdate(
      { id: Number(req.params.id) },
      req.body,
      { new: true }
    );
    if (!updatedCriminal) {
      res.status(404).json({ message: 'Criminal not found' });
      return;
    }
    res.status(200).json(updatedCriminal);
  } catch (error) {
    res.status(500).json({ message: 'Error updating criminal', error });
  }
};

// DELETE - eliminar un criminal por ID numérico
export const deleteCriminal = async (req: Request, res: Response): Promise<void> => {
  try {
    const deletedCriminal = await Criminal.findOneAndDelete({ id: Number(req.params.id) });
    if (!deletedCriminal) {
      res.status(404).json({ message: 'Criminal not found' });
      return;
    }
    res.status(200).json({ message: 'Criminal deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting criminal', error });
  }
};
