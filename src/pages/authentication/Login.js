import React from 'react';
import { Row, Col, Form, Input, Button } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import logo from '../../images/logo.png';
import { Link } from 'react-router-dom';

const Login = () => {
  const onFinish = async (values) => {
    const formData = new FormData();
    formData.append('login_username', values.username);
    formData.append('login_password', values.password);
    try {
      const response = await fetch('http://localhost/secure-code/cors2.php', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });
      alert(await response.text());
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div>
      <Row type="flex" justify="center" align="middle" style={{ height: '100vh' }}>
        <Col md={8} sm={12} xs={24}>
          <img src={logo} alt="Logo Fakebook" style={{ width: '100%', paddingLeft: '24px', paddingRight: '24px', maxWidth: '400px' }}></img>
        </Col>
        <Col md={8} sm={12} xs={24}>
          <Form onFinish={onFinish} className="login-form" style={{ maxWidth: '400px', width: '100%' }}>
            <Form.Item
              name="username"
              rules={[{ required: true, message: 'Please input your Username!' }]}
            >
              <Input prefix={<UserOutlined className="site-form-item-icon" />} placeholder="Username" />
            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please input your Password!' }]}
            >
              <Input.Password
                prefix={<LockOutlined className="site-form-item-icon" />}
                placeholder="Password"
              />
            </Form.Item>
            <Row>
              <Col span={12}>
                <Form.Item>
                  <Link to='/signup'>
                    <Button block type="link">
                      Signup
                    </Button>
                  </Link>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item>
                  <Button block type="primary" htmlType="submit" className="login-form-button">
                    Log in
                  </Button>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row >
    </div >
  );
};

export default Login;