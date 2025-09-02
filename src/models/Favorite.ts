import mongoose, { Schema, Document } from 'mongoose';

export interface IFavorite extends Document {
  user: mongoose.Types.ObjectId;
  blog: mongoose.Types.ObjectId;
}

const FavoriteSchema: Schema = new Schema({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  blog: {
    type: Schema.Types.ObjectId,
    ref: 'Blog',
    required: true
  }
}, {
  timestamps: true
});

// Ensure a user can only favorite a blog once
FavoriteSchema.index({ user: 1, blog: 1 }, { unique: true });

export default mongoose.model<IFavorite>('Favorite', FavoriteSchema);
