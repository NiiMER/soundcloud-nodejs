const Joi = require('joi');

class User {
  constructor(data) {
    this.validate(data);
    this.id = data.id;
    this.username = data.username;
    this.full_name = data.full_name;
    this.description = data.description;
    this.avatar_url = data.avatar_url;
    this.website = data.website;
    this.city = data.city;
    this.country = data.country;
    this.track_count = data.track_count || 0;
    this.followers_count = data.followers_count || 0;
    this.followings_count = data.followings_count || 0;
    this.created_at = data.created_at;
  }

  validate(data) {
    const schema = Joi.object({
      id: Joi.number().required(),
      username: Joi.string().min(1).max(50).required(),
      full_name: Joi.string().max(100).allow(null, ''),
      description: Joi.string().max(1000).allow(null, ''),
      avatar_url: Joi.string().uri().allow(null, ''),
      website: Joi.string().uri().allow(null, ''),
      city: Joi.string().max(100).allow(null, ''),
      country: Joi.string().max(100).allow(null, ''),
      track_count: Joi.number().min(0),
      followers_count: Joi.number().min(0),
      followings_count: Joi.number().min(0),
      created_at: Joi.string().isoDate().required()
    });

    const { error } = schema.validate(data);
    if (error) {
      throw new Error(`User validation failed: ${error.message}`);
    }
  }

  getFormattedDate() {
    if (!this.created_at) return 'Unknown';
    return new Date(this.created_at).toLocaleDateString();
  }

  isVerified() {
    return this.followers_count > 1000;
  }

  isPopular() {
    return this.followers_count > 10000;
  }

  getProfileCompleteness() {
    let completeness = 0;
    const fields = ['full_name', 'description', 'avatar_url', 'website', 'city', 'country'];
    
    fields.forEach(field => {
      if (this[field]) completeness += 16.67; // 100% / 6 fields
    });
    
    return Math.round(completeness);
  }

  toJSON() {
    return {
      id: this.id,
      username: this.username,
      full_name: this.full_name,
      description: this.description,
      avatar_url: this.avatar_url,
      website: this.website,
      city: this.city,
      country: this.country,
      track_count: this.track_count,
      followers_count: this.followers_count,
      followings_count: this.followings_count,
      created_at: this.created_at,
      formatted_date: this.getFormattedDate(),
      is_verified: this.isVerified(),
      is_popular: this.isPopular(),
      profile_completeness: this.getProfileCompleteness()
    };
  }
}

module.exports = User;
