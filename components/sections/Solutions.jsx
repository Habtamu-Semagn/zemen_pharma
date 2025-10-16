import SolutionImage from "@/public/ai_solution.jpg";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import Image from "next/image";
import ArrowAnimation from "../shared/ArrowAnimation";
export default function Solutions() {
  return (
    <section
      id="ai-solutions"
      className="flex flex-col justify-center max-w-5xl mx-auto"
    >
      <div className="grid md:grid-cols-2 gap-10 my-20">
        <div className="my-10 block">
          <Image src={SolutionImage} alt="ai-powered-solutions-image" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-emerald-700 mb-12 text-center mt-20">
            AI-Powered Solutions
          </h3>
          <div className="text-gray-700">
            Zemen Pharma is an AI-powered pharmacy management system designed to
            streamline operations, enhance efficiency, and provide real-time
            insights for pharmacy owners, staff, and customers.
          </div>
          <ArrowAnimation />
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Smart Inventory Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              AI predicts stock shortages before they happen and alerts you
              about expiring medicines, ensuring you never run out of essential
              medications.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Intelligent Sales Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Get automated insights on top-selling products, revenue trends,
              and customer preferences to make data-driven business decisions.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Smart Medicine Search
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Customers can search medicines using text descriptions or even
              images, with intelligent matching to find exactly what they need.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Automated Customer Support
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              AI chatbot helps customers find medicines, locate nearby
              pharmacies, and get instant answers to their questions 24/7.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Real-time Business Dashboards
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Monitor your entire pharmacy operation in real-time with
              customizable dashboards that show key performance indicators at a
              glance.
            </p>
          </CardContent>
        </Card>

        <Card className="bg-white">
          <CardHeader>
            <CardTitle className="text-lg text-emerald-900">
              Multi-Branch Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Seamlessly manage multiple pharmacy locations from a single
              platform with centralized control and individual branch insights.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
