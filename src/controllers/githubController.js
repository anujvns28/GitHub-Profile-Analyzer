
const {
  fetchGithubProfile,
} = require("../service/githubService");

const analyzeProfile =
  require("../utils/analyzer");

const {
  saveProfile,
  getAllProfiles,
  getProfileByUsername,
} = require("../models/profileModel");

const analyzeGithubProfile =
  async (req, res) => {
    try {
      const { username } =
        req.params;

      const {
        user,
        repos,
      } =
        await fetchGithubProfile(
          username
        );

      const insights =
        analyzeProfile(
          user,
          repos
        );

      const profileData = {
        github_id: user.id,

        username: user.login,

        name:
          user.name || "",

        bio:
          user.bio || "",

        followers:
          user.followers,

        following:
          user.following,

        public_repos:
          user.public_repos,

        total_stars:
          insights.totalStars,

        total_forks:
          insights.totalForks,

        account_age_days:
          insights.accountAgeDays,

        profile_score:
          insights.profileScore,

        popular_repo:
          insights.popularRepo,

        top_languages:
          insights.topLanguages,

        avatar_url:
          user.avatar_url,

        profile_url:
          user.html_url,
      };

      await saveProfile(
        profileData
      );

      res.status(201).json({
        success: true,
        message:
          "Profile analyzed successfully",
        data: profileData,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to analyze profile",
      });
    }
  };

const getProfiles =
  async (req, res) => {
    try {
      const page =
        parseInt(
          req.query.page
        ) || 1;

      const limit =
        parseInt(
          req.query.limit
        ) || 10;

      const search =
        req.query.search || "";

      const offset =
        (page - 1) * limit;

      const profiles =
        await getAllProfiles(
          search,
          limit,
          offset
        );

      res.json({
        success: true,
        page,
        limit,
        count:
          profiles.length,
        data: profiles,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          error.message,
      });
    }
  };

const getSingleProfile =
  async (req, res) => {
    try {
      const { username } =
        req.params;

      const profile =
        await getProfileByUsername(
          username
        );

      if (!profile) {
        return res
          .status(404)
          .json({
            success: false,
            message:
              "Profile not found",
          });
      }

      res.json({
        success: true,
        data: profile,
      });
    } catch (error) {
      console.error(error);

      res.status(500).json({
        success: false,
        message:
          "Failed to fetch profile",
      });
    }
  };

module.exports = {
  analyzeProfile:
    analyzeGithubProfile,

  getProfiles,

  getSingleProfile,
};

