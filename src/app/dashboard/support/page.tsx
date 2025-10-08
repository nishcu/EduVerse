
'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { HelpCircle, LifeBuoy, Mail } from "lucide-react";

const faqItems = [
  {
    question: "How do I earn Knowledge Coins?",
    answer: "You can earn Knowledge Coins by participating in activities like completing quizzes, winning games, answering questions in study rooms, and creating valuable content for the community."
  },
  {
    question: "How do I reset my password?",
    answer: "You can reset your password by clicking the 'Forgot your password?' link on the login page. You will receive an email with instructions to set a new password."
  },
  {
    question: "How do parental controls work?",
    answer: "If you are a parent, you can manage your child's account from the 'Parental Controls' dashboard. You can restrict spending, chat features, and view their activity reports."
  },
  {
    question: "How do I become a tutor?",
    answer: "You can apply to become a tutor by visiting the 'Tutors' page and clicking the 'Become a Tutor' button. You will need to provide information about your expertise and teaching experience."
  }
];


export default function SupportPage() {
    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <LifeBuoy className="h-10 w-10 text-primary" />
                <div>
                <h1 className="font-headline text-4xl font-bold">Support Center</h1>
                <p className="text-muted-foreground">
                    Find answers to your questions and get help with the platform.
                </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <HelpCircle />
                                Frequently Asked Questions
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Accordion type="single" collapsible className="w-full">
                                {faqItems.map((item, index) => (
                                    <AccordionItem key={index} value={`item-${index}`}>
                                        <AccordionTrigger>{item.question}</AccordionTrigger>
                                        <AccordionContent>{item.answer}</AccordionContent>
                                    </AccordionItem>
                                ))}
                            </Accordion>
                        </CardContent>
                    </Card>
                </div>
                 <div className="md:col-span-1">
                    <Card>
                        <CardHeader>
                            <CardTitle>Contact Us</CardTitle>
                            <CardDescription>Can't find an answer? Reach out to us directly.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-start gap-4">
                                <Mail className="h-6 w-6 text-primary mt-1"/>
                                <div>
                                    <h3 className="font-semibold">Email Support</h3>
                                    <p className="text-sm text-muted-foreground">Get in touch with our support team via email for any inquiries.</p>
                                    <a href="mailto:support@eduverse.com" className="text-primary font-medium text-sm">support@eduverse.com</a>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
