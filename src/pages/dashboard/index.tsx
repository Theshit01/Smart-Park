import { Col, Row, Card } from "antd";
import {
  RadarChartOutlined,
  SnippetsOutlined,
  DollarOutlined,
  LaptopOutlined,
} from "@ant-design/icons";
import "./index.scss";
const DashBoard = () => {
  return (
    <div className="dashboard">
      <Row gutter={16}>
        <Col span={6}>
          <Card hoverable className="clearfix">
            <div className="fl area">
              <h2>13479</h2>
              <p>园区总面积（平方米）</p>
            </div>
            <div className="fr">
              <RadarChartOutlined className="icon" />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card hoverable className="clearfix">
            <div className="fl area">
              <h2>8635</h2>
              <p>总租赁面积（平方米）</p>
            </div>
            <div className="fr">
              <SnippetsOutlined className="icon" style={{ color: "#81c452" }} />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card hoverable className="clearfix">
            <div className="fl area">
              <h2>38764</h2>
              <p>园区总产值（万元）</p>
            </div>
            <div className="fr">
              <DollarOutlined className="icon" style={{ color: "#62c9cb" }} />
            </div>
          </Card>
        </Col>
        <Col span={6}>
          <Card hoverable className="clearfix">
            <div className="fl area">
              <h2>2874</h2>
              <p>入住企业总数（家）</p>
            </div>
            <div className="fr">
              <LaptopOutlined className="icon" style={{ color: "#e49362" }} />
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default DashBoard;
