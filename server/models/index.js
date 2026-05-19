const User = require('./User');
const Room = require('./Room');
const BookingRequest = require('./BookingRequest');
const Review = require('./Review');

User.hasMany(BookingRequest, { foreignKey: 'user_id' });
BookingRequest.belongsTo(User, { foreignKey: 'user_id' });

Room.hasMany(BookingRequest, { foreignKey: 'room_id' });
BookingRequest.belongsTo(Room, { foreignKey: 'room_id' });

BookingRequest.hasOne(Review, { foreignKey: 'request_id' });
Review.belongsTo(BookingRequest, { foreignKey: 'request_id' });

User.hasMany(Review, { foreignKey: 'user_id' });
Review.belongsTo(User, { foreignKey: 'user_id' });

module.exports = { User, Room, BookingRequest, Review };
