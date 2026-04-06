
import { Schema, model } from 'mongoose';

const CriminalSchema = new Schema({
  id: { type: Number, required: true, unique: true },

  // Generals
  generals: {
    name: { type: String, required: true },
    planet: { type: String, required: true },
    age: { type: Number, required: true }
  },

  // Type
  type: {
    biologic: {
      isBiologic: { type: Boolean, default: false },
      races: [{ type: String }] // ['Humano', 'Twi´lek', 'Wookiee', 'Zabrak', ...]
    },
    droid: {
      isDroid: { type: Boolean, default: false },
      droidTypes: [{ type: String }] // ['Protocolo', 'Astromecánico', 'De combate', ...]
    }
  },

  // Dedication / Office
  dedication: {
    job: { type: String, required: true }, // 'Jedi', 'Sith', 'Cazarrecompensas'...
    range: [{ type: String }], // dependen del oficio seleccionado
    dangerLevel: { type: Number, required: true },
    prisoner: { type: Boolean, default: false },
    jail: { type: String, default: null }, // solo si preso === true
  },

  // Reward
  reward: {
    amount: { type: Number, default: null },
    lastSeen: { type: String, default: null },
    deadOrAlive: { type: Boolean, default: null } // true = vivo, false = vivo/muerto
  }
});

export default model('Criminal', CriminalSchema);