const Joi = require('joi');

class Track {
  constructor(data) {
    this.validate(data);
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.duration = data.duration;
    this.genre = data.genre;
    this.artwork_url = data.artwork_url;
    this.permalink_url = data.permalink_url;
    this.created_at = data.created_at;
    this.user = data.user;
    this.playback_count = data.playback_count || 0;
    this.likes_count = data.likes_count || 0;
    this.comments_count = data.comments_count || 0;
  }

  validate(data) {
    const schema = Joi.object({
      id: Joi.number().required(),
      title: Joi.string().min(1).max(255).required(),
      description: Joi.string().allow(null, ''),
      duration: Joi.number().min(0).required(),
      genre: Joi.string().allow(null, ''),
      artwork_url: Joi.string().uri().allow(null, ''),
      permalink_url: Joi.string().uri().required(),
      created_at: Joi.string().isoDate().required(),
      user: Joi.object({
        id: Joi.number().required(),
        username: Joi.string().required(),
        avatar_url: Joi.string().uri().allow(null, '')
      }).required(),
      playback_count: Joi.number().min(0),
      likes_count: Joi.number().min(0),
      comments_count: Joi.number().min(0)
    });

    const { error } = schema.validate(data);
    if (error) {
      throw new Error(`Track validation failed: ${error.message}`);
    }
  }

  getFormattedDuration() {
    if (!this.duration) return 'Unknown';
    const minutes = Math.floor(this.duration / 60000);
    const seconds = Math.floor((this.duration % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  }

  getFormattedDate() {
    if (!this.created_at) return 'Unknown';
    return new Date(this.created_at).toLocaleDateString();
  }

  isPopular() {
    return this.playback_count > 1000 || this.likes_count > 100;
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      duration: this.duration,
      formatted_duration: this.getFormattedDuration(),
      genre: this.genre,
      artwork_url: this.artwork_url,
      permalink_url: this.permalink_url,
      created_at: this.created_at,
      formatted_date: this.getFormattedDate(),
      user: this.user,
      playback_count: this.playback_count,
      likes_count: this.likes_count,
      comments_count: this.comments_count,
      is_popular: this.isPopular()
    };
  }
}

module.exports = Track;
