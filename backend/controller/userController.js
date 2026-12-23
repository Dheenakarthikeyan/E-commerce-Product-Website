
import User from "../model/userModel.js";

import HandleError from "../helper/hadleError.js";

import { sendToken } from "../helper/jwtToken.js";

import { sendMail } from "../helper/sendMail.js";

import { v2 as cloudinary } from "cloudinary";

import { createHash } from "node:crypto";


export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please fill all fields",
      });
    }

    let avatarData = {
      public_id: "",
      url: "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    };

    if (req.files && req.files.avatar) {
      try {
        const avatarFile = req.files.avatar;
        const myCloud = await cloudinary.uploader.upload(
          avatarFile.tempFilePath,
          {
            folder: "avatar",
            width: 150,
            crop: "scale",
          }
        );

        avatarData = {
          public_id: myCloud.public_id,
          url: myCloud.secure_url,
        };
      } catch (uploadError) {
        console.log("Cloudinary Upload Error:", uploadError);
        // Continue with default avatar if upload fails
      }
    }

    const user = await User.create({
      name,
      email,
      password,
      avatar: avatarData,
    });

    sendToken(user, 201, res);
  } catch (error) {
    console.log("Register Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const loginUser = async (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return next(new HandleError("Email or password Enter", 400));


    }

    const user = await User.findOne({ email }).select("+password");

    if (!user) {
        return next(new HandleError("Invaild Email or Password ", 401));
    }
    const isvaildPassword = await user.verifyPassword(password);
    if (!isvaildPassword) {

        return next(new HandleError("Invaild Email or  password Enter ", 401));

    }
   
    /*
        const token = user.getJwtToken();
        res.json({ success: true, user,token })


    */


    sendToken(user, 200, res)
}


export const logout = async (req, res, next) => {
  try {
    res.cookie("token", null, {
      expires: new Date(Date.now()),
      httpOnly: true,
    });

    res.status(200).json({
      success: true,
      message: "Successfully Logout",
    });
  } catch (error) {
    next(error);
  }
};




// FORGOT PASSWORD
export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User does not exist",
      });
    }

    const resetToken = user.createPasswordResetToken();

    await user.save({
      validateBeforeSave: false,
    });

    const resetPasswordURL =
      `${process.env.FRONTEND_URL}/reset/${resetToken}`;

    console.log("RESET PASSWORD URL:", resetPasswordURL);

    const message = `
Reset your password using the link below:

${resetPasswordURL}

This link expires in 30 minutes.

If you did not request this password reset, please ignore this email.
`;

    const htmlMessage = `
      <div style="font-family: Arial, sans-serif; padding: 20px;">
        <h2>Password Reset Request</h2>

        <p>Reset your password using the button below:</p>

        <a
          href="${resetPasswordURL}"
          style="
            background:#4f46e5;
            color:white;
            padding:12px 20px;
            text-decoration:none;
            border-radius:6px;
            display:inline-block;
          "
        >
          Reset Password
        </a>

        <p>This link expires in 30 minutes.</p>

        <p>
          If you didn't request this, please ignore this email.
        </p>
      </div>
    `;

    await sendMail({
      email: user.email,
      subject: "Password Reset Request",
      message,
      htmlMessage,
    });

    return res.status(200).json({
      success: true,
      message: `Password reset link sent to ${user.email}`,
    });

  } catch (error) {
    console.error("========== FORGOT PASSWORD ERROR ==========");
    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Command:", error.command);
    console.error("Stack:", error.stack);

    return res.status(500).json({
      success: false,
      message: error.message,
      code: error.code,
    });
  }
};


// RESET PASSWORD
export const resetPassword = async (req, res) => {
  try {

    // Hash token from URL
    const resetPasswordToken = createHash("sha256")
      .update(req.params.token)
      .digest("hex");

    // Find user
    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: {
        $gt: Date.now(),
      },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid or expired reset token",
      });
    }

    const {
      password,
      confirmpassword,
    } = req.body;

    // Check passwords
    if (!password || !confirmpassword) {
      return res.status(400).json({
        success: false,
        message: "Please enter both passwords",
      });
    }

    // Confirm password
    if (password !== confirmpassword) {
      return res.status(400).json({
        success: false,
        message: "Passwords do not match",
      });
    }

    // Update password
    user.password = password;

    // Remove reset token
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;

    // Save password
    await user.save();

    // Login after reset
    sendToken(user, 200, res);

  } catch (error) {

    console.error("RESET PASSWORD ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to reset password",
    });
  }
};



////UserSection
export const profile = async (req, res, next) => {
    const user = await User.findById(req.user.id);

    res.status(200).json({
        success: true,
        user
    })
}


// UPDATE PROFILE
export const updateProfile = async (
  req,
  res,
  next
) => {

  try {

    const {
      name,
      email,
      avatar,
    } = req.body;


    const updateUserDetails = {
      name,
      email,
    };


    // ==================================================
    // UPDATE AVATAR
    // ==================================================

    if (
      avatar &&
      avatar !== ""
    ) {

      const user =
        await User.findById(
          req.user.id
        );


      const imageId =
        user.avatar?.public_id;


      // Delete old image
      if (imageId) {

        await cloudinary.uploader.destroy(
          imageId
        );

      }


      // Upload new image
      const myCloud =
        await cloudinary.uploader.upload(
          avatar,
          {
            folder: "avatar",
            width: 150,
            crop: "scale",
          }
        );


      updateUserDetails.avatar = {

        public_id:
          myCloud.public_id,

        url:
          myCloud.secure_url,

      };

    }


    // ==================================================
    // UPDATE DATABASE
    // ==================================================

    const user =
      await User.findByIdAndUpdate(
        req.user.id,
        updateUserDetails,
        {
          new: true,
          runValidators: true,
        }
      );


    res.status(200).json({

      success: true,

      message:
        "Profile update successfully",

      user,

    });

  } catch (error) {

    next(error);

  }

};


 // UPDATE PASSWORD
export const updatePassword = async (
  req,
  res,
  next
) => {

  try {

    const {
      oldPassword,
      newPassword,
      confirmpassword,
    } = req.body;


    // ==================================================
    // FIND USER
    // ==================================================

    const user =
      await User.findById(
        req.user.id
      ).select("+password");


    if (!user) {

      return next(
        new HandleError(
          "User not found",
          404
        )
      );

    }


    // ==================================================
    // CHECK OLD PASSWORD
    // ==================================================

    const isCorrect =
      await user.verifyPassword(
        oldPassword
      );


    if (!isCorrect) {

      return next(
        new HandleError(
          "Incorrect old password",
          400
        )
      );

    }


    // ==================================================
    // CHECK NEW PASSWORD
    // ==================================================

    if (
      newPassword !==
      confirmpassword
    ) {

      return next(
        new HandleError(
          "Confirm password must be same as new password",
          400
        )
      );

    }


    // ==================================================
    // UPDATE PASSWORD
    // ==================================================

    user.password =
      newPassword;


    await user.save();


    // ==================================================
    // SEND TOKEN
    // ==================================================

    sendToken(
      user,
      200,
      res
    );

  } catch (error) {

    next(error);

  }

};

//adminSection
export const getUser = async (req, res) => {
    const users = await User.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true,
        count: users.length,
        users,
        user: users
    })
}


export const getSingleUser = async (req, res, next) => {
    const id = req.params.id;
    const user = await User.findById(id);
    if (!user) {
        return next(new HandleError("User does not exist", 400));
    }

    res.status(200).json({
        success: true,
        user
    })


}

export const updateUserRole = async (req, res, next) => {
    const { role } = req.body;
    const id = req.params.id;
    const updateRole = { role };
    const user = await User.findByIdAndUpdate(id, updateRole, { new: true });
    if (!user) {
        return next(new HandleError("User does not exist :", 400));
    }

    res.status(200).json({
        success: true,
        user
    })
}

export const deleteUser = async (req, res, next) => {
    const id = req.params.id;

    const user = await User.findById(id);

    if (!user) {
        return next(new HandleError("User does not exist", 400));
    }

    await User.findByIdAndDelete(id);

    res.status(200).json({
        success: true,
        message: "User deleted successfully"
    })
}