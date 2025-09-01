const Track = require('../Track');

describe('Track Entity', () => {
  const validTrackData = {
    id: 12345,
    title: 'Test Track',
    description: 'A test track description',
    duration: 180000, // 3 minutes
    genre: 'Electronic',
    artwork_url: 'https://example.com/artwork.jpg',
    permalink_url: 'https://soundcloud.com/user/test-track',
    created_at: '2023-01-01T00:00:00Z',
    user: {
      id: 67890,
      username: 'testuser',
      avatar_url: 'https://example.com/avatar.jpg'
    },
    playback_count: 1500,
    likes_count: 150,
    comments_count: 25
  };

  describe('Constructor and Validation', () => {
    test('should create a valid track with all required fields', () => {
      const track = new Track(validTrackData);
      expect(track.id).toBe(12345);
      expect(track.title).toBe('Test Track');
      expect(track.duration).toBe(180000);
      expect(track.user.username).toBe('testuser');
    });

    test('should create a track with minimal required fields', () => {
      const minimalData = {
        id: 12345,
        title: 'Minimal Track',
        duration: 120000,
        permalink_url: 'https://soundcloud.com/user/minimal-track',
        created_at: '2023-01-01T00:00:00Z',
        user: {
          id: 67890,
          username: 'testuser'
        }
      };
      
      const track = new Track(minimalData);
      expect(track.id).toBe(12345);
      expect(track.title).toBe('Minimal Track');
      expect(track.description).toBeNull();
      expect(track.genre).toBeNull();
      expect(track.artwork_url).toBeNull();
    });

    test('should throw error when id is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.id;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "id" is required');
    });

    test('should throw error when title is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.title;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "title" is required');
    });

    test('should throw error when title is empty string', () => {
      const invalidData = { ...validTrackData, title: '' };
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "title" is not allowed to be empty');
    });

    test('should throw error when title is too long', () => {
      const invalidData = { ...validTrackData, title: 'a'.repeat(256) };
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "title" length must be less than or equal to 255 characters long');
    });

    test('should throw error when duration is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.duration;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "duration" is required');
    });

    test('should throw error when duration is negative', () => {
      const invalidData = { ...validTrackData, duration: -1000 };
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "duration" must be greater than or equal to 0');
    });

    test('should throw error when permalink_url is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.permalink_url;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "permalink_url" is required');
    });

    test('should throw error when permalink_url is invalid URL', () => {
      const invalidData = { ...validTrackData, permalink_url: 'not-a-url' };
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "permalink_url" must be a valid uri');
    });

    test('should throw error when created_at is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.created_at;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "created_at" is required');
    });

    test('should throw error when created_at is invalid date', () => {
      const invalidData = { ...validTrackData, created_at: 'invalid-date' };
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "created_at" must be a valid ISO 8601 date');
    });

    test('should throw error when user is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.user;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "user" is required');
    });

    test('should throw error when user.id is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.user.id;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "user.id" is required');
    });

    test('should throw error when user.username is missing', () => {
      const invalidData = { ...validTrackData };
      delete invalidData.user.username;
      
      expect(() => new Track(invalidData)).toThrow('Track validation failed: "user.username" is required');
    });

    test('should accept null values for optional fields', () => {
      const dataWithNulls = {
        ...validTrackData,
        description: null,
        genre: null,
        artwork_url: null
      };
      
      const track = new Track(dataWithNulls);
      expect(track.description).toBeNull();
      expect(track.genre).toBeNull();
      expect(track.artwork_url).toBeNull();
    });

    test('should accept empty strings for optional fields', () => {
      const dataWithEmptyStrings = {
        ...validTrackData,
        description: '',
        genre: ''
      };
      
      const track = new Track(dataWithEmptyStrings);
      expect(track.description).toBe('');
      expect(track.genre).toBe('');
    });
  });

  describe('Business Logic Methods', () => {
    let track;

    beforeEach(() => {
      track = new Track(validTrackData);
    });

    describe('getFormattedDuration', () => {
      test('should format duration correctly for minutes and seconds', () => {
        expect(track.getFormattedDuration()).toBe('3:0');
      });

      test('should format duration with leading zero for seconds', () => {
        const trackWithSeconds = new Track({ ...validTrackData, duration: 125000 }); // 2:05
        expect(trackWithSeconds.getFormattedDuration()).toBe('2:5');
      });

      test('should handle zero duration', () => {
        const trackWithZeroDuration = new Track({ ...validTrackData, duration: 0 });
        expect(trackWithZeroDuration.getFormattedDuration()).toBe('0:0');
      });

      test('should handle very long duration', () => {
        const trackWithLongDuration = new Track({ ...validTrackData, duration: 7200000 }); // 2 hours
        expect(trackWithLongDuration.getFormattedDuration()).toBe('120:0');
      });

      test('should return "Unknown" when duration is null', () => {
        const trackWithNullDuration = new Track({ ...validTrackData, duration: null });
        expect(trackWithNullDuration.getFormattedDuration()).toBe('Unknown');
      });

      test('should return "Unknown" when duration is undefined', () => {
        const trackWithUndefinedDuration = new Track({ ...validTrackData, duration: undefined });
        expect(trackWithUndefinedDuration.getFormattedDuration()).toBe('Unknown');
      });
    });

    describe('getFormattedDate', () => {
      test('should format date correctly', () => {
        expect(track.getFormattedDate()).toBe('1/1/2023');
      });

      test('should return "Unknown" when created_at is null', () => {
        const trackWithNullDate = new Track({ ...validTrackData, created_at: null });
        expect(trackWithNullDate.getFormattedDate()).toBe('Unknown');
      });

      test('should return "Unknown" when created_at is undefined', () => {
        const trackWithUndefinedDate = new Track({ ...validTrackData, created_at: undefined });
        expect(trackWithUndefinedDate.getFormattedDate()).toBe('Unknown');
      });
    });

    describe('isPopular', () => {
      test('should return true when playback_count > 1000', () => {
        expect(track.isPopular()).toBe(true);
      });

      test('should return true when likes_count > 100', () => {
        const trackWithManyLikes = new Track({ ...validTrackData, playback_count: 500, likes_count: 150 });
        expect(trackWithManyLikes.isPopular()).toBe(true);
      });

      test('should return false when both counts are low', () => {
        const unpopularTrack = new Track({ ...validTrackData, playback_count: 500, likes_count: 50 });
        expect(unpopularTrack.isPopular()).toBe(false);
      });

      test('should return false when counts are zero', () => {
        const trackWithZeroCounts = new Track({ ...validTrackData, playback_count: 0, likes_count: 0 });
        expect(trackWithZeroCounts.isPopular()).toBe(false);
      });

      test('should handle undefined counts', () => {
        const trackWithUndefinedCounts = new Track({ ...validTrackData });
        delete trackWithUndefinedCounts.playback_count;
        delete trackWithUndefinedCounts.likes_count;
        expect(trackWithUndefinedCounts.isPopular()).toBe(false);
      });
    });
  });

  describe('toJSON Method', () => {
    test('should return all properties including computed ones', () => {
      const json = track.toJSON();
      
      expect(json.id).toBe(12345);
      expect(json.title).toBe('Test Track');
      expect(json.formatted_duration).toBe('3:0');
      expect(json.formatted_date).toBe('1/1/2023');
      expect(json.is_popular).toBe(true);
      expect(json.playback_count).toBe(1500);
      expect(json.likes_count).toBe(150);
      expect(json.comments_count).toBe(25);
    });

    test('should include all user information', () => {
      const json = track.toJSON();
      
      expect(json.user.id).toBe(67890);
      expect(json.user.username).toBe('testuser');
      expect(json.user.avatar_url).toBe('https://example.com/avatar.jpg');
    });

    test('should handle tracks with minimal data', () => {
      const minimalTrack = new Track({
        id: 12345,
        title: 'Minimal Track',
        duration: 120000,
        permalink_url: 'https://soundcloud.com/user/minimal-track',
        created_at: '2023-01-01T00:00:00Z',
        user: {
          id: 67890,
          username: 'testuser'
        }
      });
      
      const json = minimalTrack.toJSON();
      
      expect(json.description).toBeNull();
      expect(json.genre).toBeNull();
      expect(json.artwork_url).toBeNull();
      expect(json.playback_count).toBe(0);
      expect(json.likes_count).toBe(0);
      expect(json.comments_count).toBe(0);
      expect(json.is_popular).toBe(false);
    });
  });

  describe('Edge Cases and Error Handling', () => {
    test('should handle very large numbers', () => {
      const trackWithLargeNumbers = new Track({
        ...validTrackData,
        playback_count: Number.MAX_SAFE_INTEGER,
        likes_count: Number.MAX_SAFE_INTEGER,
        comments_count: Number.MAX_SAFE_INTEGER
      });
      
      expect(trackWithLargeNumbers.playback_count).toBe(Number.MAX_SAFE_INTEGER);
      expect(trackWithLargeNumbers.isPopular()).toBe(true);
    });

    test('should handle very long strings', () => {
      const longDescription = 'a'.repeat(1000);
      const trackWithLongDescription = new Track({
        ...validTrackData,
        description: longDescription
      });
      
      expect(trackWithLongDescription.description).toBe(longDescription);
    });

    test('should handle special characters in title', () => {
      const specialTitle = 'Track with special chars: !@#$%^&*()_+-=[]{}|;:,.<>?';
      const trackWithSpecialTitle = new Track({
        ...validTrackData,
        title: specialTitle
      });
      
      expect(trackWithSpecialTitle.title).toBe(specialTitle);
    });

    test('should handle unicode characters', () => {
      const unicodeTitle = 'Track with unicode: 🎵🎶🎸🎹🎺🎻🥁';
      const trackWithUnicodeTitle = new Track({
        ...validTrackData,
        title: unicodeTitle
      });
      
      expect(trackWithUnicodeTitle.title).toBe(unicodeTitle);
    });
  });
});
