const Joi = require('joi');

class Playlist {
  constructor(data) {
    this.validate(data);
    this.id = data.id;
    this.title = data.title;
    this.description = data.description;
    this.artwork_url = data.artwork_url;
    this.duration = data.duration;
    this.track_count = data.track_count || 0;
    this.user = data.user;
    this.created_at = data.created_at;
    this.updated_at = data.updated_at;
    this.genre = data.genre;
    this.tags = data.tags || [];
    this.is_public = data.is_public !== false;
  }

  validate(data) {
    const schema = Joi.object({
      id: Joi.number().required(),
      title: Joi.string().min(1).max(255).required(),
      description: Joi.string().max(1000).allow(null, ''),
      artwork_url: Joi.string().uri().allow(null, ''),
      duration: Joi.number().min(0),
      track_count: Joi.number().min(0),
      user: Joi.object({
        id: Joi.number().required(),
        username: Joi.string().required(),
        avatar_url: Joi.string().uri().allow(null, '')
      }).required(),
      created_at: Joi.string().isoDate().required(),
      updated_at: Joi.string().isoDate().allow(null, ''),
      genre: Joi.string().allow(null, ''),
      tags: Joi.array().items(Joi.string()),
      is_public: Joi.boolean()
    });

    const { error } = schema.validate(data);
    if (error) {
      throw new Error(`Playlist validation failed: ${error.message}`);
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

  getFormattedUpdatedDate() {
    if (!this.updated_at) return 'Never updated';
    return new Date(this.updated_at).toLocaleDateString();
  }

  isLongPlaylist() {
    return this.track_count > 20;
  }

  isShortPlaylist() {
    return this.track_count <= 5;
  }

  hasTags() {
    return this.tags && this.tags.length > 0;
  }

  getTagString() {
    if (!this.hasTags()) return '';
    return this.tags.join(', ');
  }

  toJSON() {
    return {
      id: this.id,
      title: this.title,
      description: this.description,
      artwork_url: this.artwork_url,
      duration: this.duration,
      formatted_duration: this.getFormattedDuration(),
      track_count: this.track_count,
      user: this.user,
      created_at: this.created_at,
      formatted_date: this.getFormattedDate(),
      updated_at: this.updated_at,
      formatted_updated_date: this.getFormattedUpdatedDate(),
      genre: this.genre,
      tags: this.tags,
      tag_string: this.getTagString(),
      is_public: this.is_public,
      is_long_playlist: this.isLongPlaylist(),
      is_short_playlist: this.isShortPlaylist(),
      has_tags: this.hasTags()
    };
  }
}

module.exports = Playlist;
