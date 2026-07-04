import { AuthNav } from "../components/AuthNav";
import { Container } from "../components/Container";
import { InputBox } from "../components/InputBox";
import { Card } from "../components/Card";
import { Footer } from "../components/Footer";

export const Signup = () => {
  return (
    <div className="min-h-screen bg-linear-to-b from-blue-100  via-blue-200 to-blue-100">
      <Container>
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute left-0 top-0 h-full"></div>

        <AuthNav text="Already have an account?" buttonText="Sign In" />
        <Card
          className="max-w-2xl w-full flex flex-col items-center mt-30 mx-auto border-neutral-400 "
          boxLabel="Sign up"
          description="Create your free account to start using Payo"
        >
          <div className="pt-8 py-4">
            <InputBox
              label="Enter your email"
              className="px-10"
              placeholder="random@example.com"
              type="text"
            ></InputBox>
            <InputBox
              label="Enter your first name"
              className="px-10"
              placeholder="firstname"
              type="text"
            ></InputBox>
            <InputBox
              label="Enter your last name"
              className="px-10"
              placeholder="lastname"
              type="text"
            ></InputBox>
            <InputBox
              label="Enter your password"
              className="px-10"
              placeholder="********"
              type="password"
            ></InputBox>
          </div>
        </Card>
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute right-0 top-0 h-full"></div>
      </Container>
      <div className="bg-linear-to-l from-neutral-100 via-neutral-400 to-neutral-100 w-full h-px top-0 mt-25"></div>
      <Container>
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute left-0 top-0 h-full"></div>
        <Footer></Footer>
        <div className="bg-linear-to-b from-neutral-100 via-neutral-400 to-neutral-100 w-px absolute right-0 top-0 h-full"></div>
      </Container>
    </div>
  );
};
