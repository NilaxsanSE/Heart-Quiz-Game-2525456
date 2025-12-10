import userModel from "../models/userModel.js";

// Update user's highest score
export const updateScore = async (req, res) => {
  try {
    const { email, score } = req.body;
    if (!email || score === undefined) {
      return res.json({ success: false, message: "Email and score required" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "User not found" });
    }

    // Only update if the new score is higher
    if (score > (user.highestScore || 0)) {
      user.highestScore = score;
      await user.save();
    }

    res.json({
      success: true,
      message: "Score updated successfully",
      highestScore: user.highestScore,
    });
  } catch (error) {
    console.error("Error updating score:", error);
    res.json({ success: false, message: "Error updating score" });
  }
};

// Get top 10 players for leaderboard
export const getLeaderboard = async (req, res) => {
  try {
    const leaderboard = await userModel
      .find({}, "name highestScore -_id")
      .sort({ highestScore: -1 })
      .limit(10);

    res.json({ success: true, leaderboard });
  } catch (error) {
    console.error("Error fetching leaderboard:", error);
    res.json({ success: false, message: "Error fetching leaderboard" });
  }
};
