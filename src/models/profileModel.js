const pool = require("../config/db");

const saveProfile = async (
  profileData
) => {
  const query = `
    INSERT INTO profiles (
      github_id,
      username,
      name,
      bio,
      followers,
      following,
      public_repos,
      total_stars,
      total_forks,
      account_age_days,
      profile_score,
      popular_repo,
      top_languages,
      avatar_url,
      profile_url
    )
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

    ON DUPLICATE KEY UPDATE

      name = VALUES(name),
      bio = VALUES(bio),
      followers = VALUES(followers),
      following = VALUES(following),
      public_repos = VALUES(public_repos),
      total_stars = VALUES(total_stars),
      total_forks = VALUES(total_forks),
      account_age_days = VALUES(account_age_days),
      profile_score = VALUES(profile_score),
      popular_repo = VALUES(popular_repo),
      top_languages = VALUES(top_languages),
      avatar_url = VALUES(avatar_url),
      profile_url = VALUES(profile_url)
  `;

  const values = [
    profileData.github_id,
    profileData.username,
    profileData.name,
    profileData.bio,
    profileData.followers,
    profileData.following,
    profileData.public_repos,
    profileData.total_stars,
    profileData.total_forks,
    profileData.account_age_days,
    profileData.profile_score,
    profileData.popular_repo,
    JSON.stringify(
      profileData.top_languages
    ),
    profileData.avatar_url,
    profileData.profile_url,
  ];

  const [result] =
    await pool.execute(
      query,
      values
    );

  return result;
};

const getAllProfiles = async (
  search = "",
  limit = 10,
  offset = 0
) => {
  limit = Number(limit);
  offset = Number(offset);

  const [rows] = await pool.query(
    `
    SELECT *
    FROM profiles
    WHERE username LIKE ?
    ORDER BY analyzed_at DESC
    LIMIT ${limit}
    OFFSET ${offset}
    `,
    [`%${search}%`]
  );

  return rows;
};

const getProfileByUsername =
  async (username) => {
    const [rows] =
      await pool.execute(
        `
      SELECT *
      FROM profiles
      WHERE username = ?
    `,
        [username]
      );

    return rows[0];
  };

module.exports = {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
};