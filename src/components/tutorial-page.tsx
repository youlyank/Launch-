'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Play, 
  CheckCircle, 
  ArrowRight, 
  Github, 
  Container, 
  Cloud, 
  Zap, 
  BookOpen,
  Users,
  Clock,
  Star,
  Target,
  Lightbulb,
  Rocket,
  Shield
} from 'lucide-react'

export default function TutorialPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [completedSteps, setCompletedSteps] = useState<number[]>([])

  const tutorialSteps = [
    {
      id: 1,
      title: 'Welcome to DevPlatform Pro',
      description: 'Learn how to deploy applications without technical knowledge',
      icon: Rocket,
      duration: '2 min',
      content: {
        overview: 'DevPlatform Pro transforms complex DevOps into simple clicks. No coding required!',
        keyPoints: [
          'Connect GitHub repositories with one click',
          'Build Docker containers automatically',
          'Deploy to Kubernetes without YAML files',
          'Automate workflows with visual builders'
        ],
        action: 'Get started with your first deployment'
      }
    },
    {
      id: 2,
      title: 'Connect Your GitHub Account',
      description: 'Link your repositories to enable automated deployments',
      icon: Github,
      duration: '3 min',
      content: {
        overview: 'Connect your GitHub account to import your projects and enable CI/CD.',
        keyPoints: [
          'Secure OAuth authentication',
          'Import unlimited repositories',
          'Automatic webhook setup',
          'Branch-based deployments'
        ],
        action: 'Connect your GitHub account now'
      }
    },
    {
      id: 3,
      title: 'Create Your First Container',
      description: 'Build Docker containers without writing Dockerfiles',
      icon: Container,
      duration: '5 min',
      content: {
        overview: 'Our smart container builder creates optimized Docker containers automatically.',
        keyPoints: [
          'Choose from pre-built templates',
          'Automatic dependency detection',
          'Optimized for production',
          'One-click deployment'
        ],
        action: 'Build your first container'
      }
    },
    {
      id: 4,
      title: 'Deploy to Kubernetes',
      description: 'Launch your application to production clusters',
      icon: Cloud,
      duration: '4 min',
      content: {
        overview: 'Deploy to Kubernetes with our simplified interface. No YAML knowledge required.',
        keyPoints: [
          'Visual deployment wizard',
          'Automatic resource configuration',
          'Built-in load balancing',
          'Health monitoring included'
        ],
        action: 'Deploy your first application'
      }
    },
    {
      id: 5,
      title: 'Setup Automated Workflows',
      description: 'Create CI/CD pipelines with visual builders',
      icon: Zap,
      duration: '6 min',
      content: {
        overview: 'Automate your deployment pipeline with our drag-and-drop workflow builder.',
        keyPoints: [
          'Visual workflow designer',
          'Pre-built templates',
          'GitHub integration',
          'Automatic testing and deployment'
        ],
        action: 'Create your first workflow'
      }
    }
  ]

  const successStories = [
    {
      name: 'Sarah Chen',
      role: 'Marketing Manager',
      company: 'TechStart Inc.',
      story: 'I deployed our company website in 15 minutes without writing a single line of code. Amazing!',
      result: 'Launched in 15 minutes'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Small Business Owner',
      company: 'Local Services Co.',
      story: 'As someone with no technical background, I was able to set up automated deployments for our app.',
      result: 'Saved $2000/month on DevOps costs'
    },
    {
      name: 'Emily Johnson',
      role: 'Product Manager',
      company: 'StartupHub',
      story: 'Our team can now deploy features multiple times a day without waiting for developers.',
      result: '10x faster deployment cycles'
    }
  ]

  const commonQuestions = [
    {
      question: 'Do I need to know how to code?',
      answer: 'No! DevPlatform Pro is designed for non-technical users. Everything is done through our visual interface.',
      category: 'Getting Started'
    },
    {
      question: 'What programming languages are supported?',
      answer: 'We support all popular languages including Node.js, Python, Ruby, PHP, Java, Go, and static sites.',
      category: 'Technical'
    },
    {
      question: 'Can I use my own cloud account?',
      answer: 'Yes! You can connect your AWS, Google Cloud, or Azure account, or use our managed infrastructure.',
      category: 'Infrastructure'
    },
    {
      question: 'How much does it cost?',
      answer: 'We have plans starting from $29/month for small teams, with a 14-day free trial.',
      category: 'Pricing'
    },
    {
      question: 'What if I need help?',
      answer: 'We offer 24/7 support via chat, email, and phone. Plus, we have video tutorials and documentation.',
      category: 'Support'
    }
  ]

  const markStepComplete = (stepId: number) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId])
    }
    if (stepId < tutorialSteps.length - 1) {
      setCurrentStep(stepId + 1)
    }
  }

  const currentStepData = tutorialSteps[currentStep]
  const progress = ((completedSteps.length + (currentStep > 0 ? 1 : 0)) / tutorialSteps.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Header */}
      <header className="border-b bg-white/50 backdrop-blur-sm dark:bg-slate-900/50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">Tutorial Center</span>
              </div>
              <Badge variant="secondary">Non-Tech Friendly</Badge>
            </div>
            <Button variant="outline">
              Skip Tutorial
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Tutorial Progress</span>
            <span className="text-sm text-muted-foreground">
              {completedSteps.length + (currentStep > 0 ? 1 : 0)} of {tutorialSteps.length} completed
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Tabs defaultValue="tutorial" className="space-y-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="tutorial">Interactive Tutorial</TabsTrigger>
            <TabsTrigger value="templates">Quick Templates</TabsTrigger>
            <TabsTrigger value="stories">Success Stories</TabsTrigger>
            <TabsTrigger value="faq">FAQ</TabsTrigger>
          </TabsList>

          {/* Interactive Tutorial */}
          <TabsContent value="tutorial" className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Step Navigation */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Tutorial Steps</CardTitle>
                    <CardDescription>Follow these steps to get started</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {tutorialSteps.map((step, index) => (
                      <div
                        key={step.id}
                        className={`p-3 rounded-lg border cursor-pointer transition-all ${
                          index === currentStep
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-950'
                            : completedSteps.includes(step.id)
                            ? 'border-green-500 bg-green-50 dark:bg-green-950'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setCurrentStep(index)}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            completedSteps.includes(step.id)
                              ? 'bg-green-500 text-white'
                              : index === currentStep
                              ? 'bg-blue-500 text-white'
                              : 'bg-gray-200 text-gray-600'
                          }`}>
                            {completedSteps.includes(step.id) ? (
                              <CheckCircle className="w-4 h-4" />
                            ) : (
                              <span className="text-sm font-bold">{index + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="font-medium text-sm">{step.title}</p>
                            <p className="text-xs text-muted-foreground flex items-center">
                              <Clock className="w-3 h-3 mr-1" />
                              {step.duration}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Current Step Content */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <currentStepData.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl">{currentStepData.title}</CardTitle>
                        <CardDescription>{currentStepData.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <h3 className="font-semibold mb-3">Overview</h3>
                      <p className="text-muted-foreground">{currentStepData.content.overview}</p>
                    </div>

                    <div>
                      <h3 className="font-semibold mb-3">Key Points</h3>
                      <div className="space-y-2">
                        {currentStepData.content.keyPoints.map((point, index) => (
                          <div key={index} className="flex items-center space-x-2">
                            <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm">{point}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        <Target className="w-5 h-5 text-blue-600" />
                        <h4 className="font-medium">Your Action</h4>
                      </div>
                      <p className="text-sm text-blue-800 dark:text-blue-200 mb-4">
                        {currentStepData.content.action}
                      </p>
                      <Button 
                        onClick={() => markStepComplete(currentStepData.id)}
                        disabled={completedSteps.includes(currentStepData.id)}
                      >
                        {completedSteps.includes(currentStepData.id) ? (
                          <>
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Completed
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Complete Step
                          </>
                        )}
                      </Button>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                        disabled={currentStep === 0}
                      >
                        Previous
                      </Button>
                      <Button
                        onClick={() => setCurrentStep(Math.min(tutorialSteps.length - 1, currentStep + 1))}
                        disabled={currentStep === tutorialSteps.length - 1}
                      >
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Quick Templates */}
          <TabsContent value="templates" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Quick Start Templates</h2>
              <p className="text-muted-foreground">Choose a template to get started immediately</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  name: 'Simple Website',
                  description: 'Deploy a static HTML/CSS/JS website',
                  difficulty: 'Easy',
                  time: '2 min',
                  icon: Rocket,
                  features: ['Static files', 'CDN included', 'SSL certificate', 'Custom domain']
                },
                {
                  name: 'Node.js App',
                  description: 'Deploy a Node.js web application',
                  difficulty: 'Easy',
                  time: '5 min',
                  icon: Container,
                  features: ['Auto-detect framework', 'Environment variables', 'Database connection', 'Health checks']
                },
                {
                  name: 'Python API',
                  description: 'Deploy a Python REST API',
                  difficulty: 'Medium',
                  time: '8 min',
                  icon: Cloud,
                  features: ['Django/Flask support', 'Database setup', 'API documentation', 'Rate limiting']
                },
                {
                  name: 'E-commerce Store',
                  description: 'Launch an online store quickly',
                  difficulty: 'Medium',
                  time: '10 min',
                  icon: Shield,
                  features: ['Payment integration', 'Inventory management', 'SSL security', 'Admin panel']
                },
                {
                  name: 'Microservices',
                  description: 'Deploy multiple connected services',
                  difficulty: 'Advanced',
                  time: '15 min',
                  icon: Zap,
                  features: ['Service mesh', 'Load balancing', 'Auto-scaling', 'Monitoring']
                },
                {
                  name: 'Mobile Backend',
                  description: 'Backend for mobile applications',
                  difficulty: 'Medium',
                  time: '12 min',
                  icon: Users,
                  features: ['REST API', 'Real-time sync', 'Push notifications', 'User authentication']
                }
              ].map((template, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <template.icon className="w-8 h-8 text-blue-600" />
                      <Badge variant={
                        template.difficulty === 'Easy' ? 'secondary' :
                        template.difficulty === 'Medium' ? 'default' : 'destructive'
                      }>
                        {template.difficulty}
                      </Badge>
                    </div>
                    <CardTitle>{template.name}</CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-1" />
                        {template.time}
                      </div>
                      <div className="space-y-1">
                        {template.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-center space-x-2">
                            <CheckCircle className="w-3 h-3 text-green-500" />
                            <span className="text-xs">{feature}</span>
                          </div>
                        ))}
                      </div>
                      <Button className="w-full">
                        Use Template
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Success Stories */}
          <TabsContent value="stories" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Success Stories</h2>
              <p className="text-muted-foreground">See how non-technical users are building amazing things</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {successStories.map((story, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">
                          {story.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <CardTitle className="text-lg">{story.name}</CardTitle>
                        <CardDescription>{story.role} at {story.company}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <blockquote className="text-sm text-muted-foreground mb-4">
                      "{story.story}"
                    </blockquote>
                    <div className="flex items-center space-x-2">
                      <Star className="w-4 h-4 text-yellow-500" />
                      <span className="text-sm font-medium">{story.result}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
              <CardContent className="p-8 text-center">
                <Lightbulb className="w-12 h-12 text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Ready to Start Your Success Story?</h3>
                <p className="text-muted-foreground mb-6">
                  Join thousands of non-technical users deploying applications with confidence
                </p>
                <Button size="lg">
                  Start Your Free Trial
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* FAQ */}
          <TabsContent value="faq" className="space-y-8">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold mb-4">Frequently Asked Questions</h2>
              <p className="text-muted-foreground">Everything you need to know about DevPlatform Pro</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {commonQuestions.map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{faq.category}</Badge>
                    </div>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardContent className="p-8 text-center">
                <h3 className="text-xl font-bold mb-4">Still have questions?</h3>
                <p className="text-muted-foreground mb-6">
                  Our support team is here to help you 24/7
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button>
                    <Users className="w-4 h-4 mr-2" />
                    Live Chat Support
                  </Button>
                  <Button variant="outline">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Browse Documentation
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}