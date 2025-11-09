import React, { useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { loginUser } from "../api/authAPI";
import { useDispatch } from "react-redux";
import { setCredentials } from "../redux/authSlice";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  interface LoginFormValues {
    email: string;
    password: string;
  }

  interface APIError {
    response?: {
      data?: {
        message?: string;
      };
    };
  }

  const onFinish = async (values: LoginFormValues) => {
    setLoading(true);
    try {
      const { data } = await loginUser(values);
      dispatch(setCredentials(data));
      message.success("Login successful!");
      navigate("/dashboard");
    } catch (err: unknown) {
      const apiError = err as APIError;
      if (
        typeof err === "object" &&
        err !== null &&
        "response" in err &&
        typeof apiError.response?.data?.message === "string"
      ) {
        message.error(apiError.response!.data!.message!);
      } else {
        message.error("Login failed");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 100 }}>
      <Card title="Login to JobPilot" style={{ width: 400 }}>
        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item name="email" label="Email" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            name="password"
            label="Password"
            rules={[{ required: true }]}
          >
            <Input.Password />
          </Form.Item>
          <Button type="primary" htmlType="submit" loading={loading} block>
            Login
          </Button>
        </Form>
      </Card>
    </div>
  );
};

export default LoginPage;
