jest.mock('../userRepository');

const { getUserProfile } = require('../userService');
const repo               = require('../userRepository');

describe('getUserProfile', () => {

  test.only('returns formatted user when found', async () => {
    repo.getUserById.mockResolvedValue({
      id: 1, name: 'Saleh Nasser', email: 'saleh@test.com', password: 'hidden'
    });

    const profile = await getUserProfile(1);

    expect(profile).toEqual({
      id: 1, name: 'Saleh Nasser', email: 'saleh@test.com'
    });
  });

  test('throws when user does not exist', async () => {
    repo.getUserById.mockResolvedValue(null);

    await expect(getUserProfile(999))
      .rejects.toThrow('User not found');
  });

  test('throws when DB itself fails', async () => {
    repo.getUserById.mockRejectedValue(new Error('Connection lost'));

    await expect(getUserProfile(1))
      .rejects.toThrow('Connection lost');
  });

});
