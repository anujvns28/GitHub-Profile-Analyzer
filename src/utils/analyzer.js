const analyzeProfile = (
  user,
  repos
) => {
  const totalStars = repos.reduce(
    (sum, repo) =>
      sum + repo.stargazers_count,
    0
  );

  const totalForks = repos.reduce(
    (sum, repo) =>
      sum + repo.forks_count,
    0
  );

  const languages = {};

  repos.forEach((repo) => {
    if (repo.language) {
      languages[repo.language] =
        (languages[repo.language] || 0) +
        1;
    }
  });

  const topLanguages =
    Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([lang]) => lang);

  const popularRepo =
    repos.sort(
      (a, b) =>
        b.stargazers_count -
        a.stargazers_count
    )[0];

  const accountAgeDays =
    Math.floor(
      (Date.now() -
        new Date(user.created_at)) /
        (1000 * 60 * 60 * 24)
    );

  const profileScore =
    user.followers * 2 +
    user.public_repos * 3 +
    totalStars * 5 +
    totalForks * 2;

  return {
    totalStars,
    totalForks,
    topLanguages,
    accountAgeDays,
    profileScore,
    popularRepo:
      popularRepo?.name || "N/A",
  };
};

module.exports = analyzeProfile;