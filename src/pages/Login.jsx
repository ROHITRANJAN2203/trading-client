//tdllAJHUEYoXDAEH
//rohitranjan85400_db_user

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  useLoginUserMutation,
  useRegisterUserMutation,
} from "@/features/api/authApi";
import { Loader2, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const Login = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [showPassword, setShowPassword] = useState({
    login: false,
    signup: false,
  });

  const [signupInput, setSignupInput] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loginInput, setLoginInput] = useState({
    email: "",
    password: "",
  });

  const [registerUser, registerState] = useRegisterUserMutation();
  const [loginUser, loginState] = useLoginUserMutation();
  const navigate = useNavigate();

  const handleChange = (e, type) => {
    const { name, value } = e.target;
    type === "signup"
      ? setSignupInput({ ...signupInput, [name]: value })
      : setLoginInput({ ...loginInput, [name]: value });
  };

  const handleSubmit = async (type) => {
    type === "signup"
      ? await registerUser(signupInput)
      : await loginUser(loginInput);
  };

  useEffect(() => {
    if (registerState.isSuccess) toast.success("Account created successfully");
    if (registerState.error)
      toast.error(registerState.error?.data?.message);
    if (loginState.isSuccess) {
      toast.success("Login successful");
      navigate("/");
    }
    if (loginState.error)
      toast.error(loginState.error?.data?.message);
  }, [registerState, loginState, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-sky-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <Card className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl border-0">
          
          {/* Header */}
          <div className="text-center pt-10 pb-6">
            <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-sky-500 flex items-center justify-center shadow-lg">
              <User className="text-white w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold mt-4 text-gray-800">
              {activeTab === "login" ? "Welcome Back" : "Become a Member"}
            </h1>
            <p className="text-blue-600 text-sm font-semibold">
              Trading with ROHiT
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid grid-cols-2 mx-6 mb-6 bg-gray-100 rounded-xl p-1">
              <TabsTrigger
                value="login"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-sky-500 data-[state=active]:text-white rounded-lg"
              >
                Login
              </TabsTrigger>
              <TabsTrigger
                value="signup"
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-500 data-[state=active]:to-blue-600 data-[state=active]:text-white rounded-lg"
              >
                Signup
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              {/* LOGIN */}
              <TabsContent value="login">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <CardContent className="space-y-4 px-6">
                    <InputField
                      icon={<Mail />}
                      placeholder="Email"
                      name="email"
                      value={loginInput.email}
                      onChange={(e) => handleChange(e, "login")}
                    />
                    <PasswordField
                      name="password"
                      show={showPassword.login}
                      toggle={() =>
                        setShowPassword({
                          ...showPassword,
                          login: !showPassword.login,
                        })
                      }
                      value={loginInput.password}
                      onChange={(e) => handleChange(e, "login")}
                    />
                  </CardContent>
                  <CardFooter className="px-6 pb-8">
                    <Button
                      onClick={() => handleSubmit("login")}
                      className="w-full h-12 text-lg rounded-xl bg-gradient-to-r from-blue-600 to-sky-500"
                    >
                      {loginState.isLoading ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        "Sign In"
                      )}
                    </Button>
                  </CardFooter>
                </motion.div>
              </TabsContent>

              {/* SIGNUP */}
              <TabsContent value="signup">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <CardContent className="space-y-4 px-6">
                    <InputField
                      icon={<User />}
                      placeholder="Full Name"
                      name="name"
                      value={signupInput.name}
                      onChange={(e) => handleChange(e, "signup")}
                    />
                    <InputField
                      icon={<Mail />}
                      placeholder="Email"
                      name="email"
                      value={signupInput.email}
                      onChange={(e) => handleChange(e, "signup")}
                    />
                    <PasswordField
                      name="password"
                      show={showPassword.signup}
                      toggle={() =>
                        setShowPassword({
                          ...showPassword,
                          signup: !showPassword.signup,
                        })
                      }
                      value={signupInput.password}
                      onChange={(e) => handleChange(e, "signup")}
                    />
                  </CardContent>
                  <CardFooter className="px-6 pb-8">
                    <Button
                      onClick={() => handleSubmit("signup")}
                      className="w-full h-12 text-lg rounded-xl bg-gradient-to-r from-sky-500 to-blue-600"
                    >
                      {registerState.isLoading ? (
                        <Loader2 className="animate-spin" />
                      ) : (
                        "Create Account"
                      )}
                    </Button>
                  </CardFooter>
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>
        </Card>
      </motion.div>
    </div>
  );
};

/* ---------- Reusable Components ---------- */

const InputField = ({ icon, ...props }) => (
  <div className="relative">
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
      {icon}
    </span>
    <Input {...props} className="pl-10 h-11 rounded-xl bg-gray-50" />
  </div>
);

const PasswordField = ({ show, toggle, value, onChange, name }) => (
  <div className="relative">
    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
    <Input
      type={show ? "text" : "password"}
      name={name}               // ✅ FIXED
      value={value}
      onChange={onChange}
      className="pl-10 pr-12 h-11 rounded-xl bg-gray-50"
      placeholder="Password"
    />
    <button
      type="button"
      onClick={toggle}
      className="absolute right-3 top-1/2 -translate-y-1/2"
    >
      {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
    </button>
  </div>
);

export default Login;
