                  duration: '4m 15s',
                    triggered: 'Schedule',
                    timestamp: '2024-01-15T06:00:00Z',
                    triggerBy: 'System'
                  },
                  {
                    pipeline: 'Web App Production Pipeline',
                    status: 'failed',
                    duration: '2m 45s',
                    triggered: 'GitHub push',
                    timestamp: '2024-01-14T22:15:00Z',
                    triggerBy: 'mike@company.com'
                  }
                ].map((run, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          run.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                        }`} />
                        <div>
                          <p className="font-medium">{run.pipeline}</p>
                          <p className="text-sm text-muted-foreground">
                            {run.triggered} • {run.triggerBy}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(run.status)}>
                          {run.status}
                        </Badge>
                        <span className="text-sm text-muted-foreground">{run.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">
                        {new Date(run.timestamp).toLocaleString()}
                      </span>
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Pipeline Detail Modal */}
      {selectedPipeline && (
        <Card className="mt-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{selectedPipeline.name}</CardTitle>
                <CardDescription>{selectedPipeline.description}</CardDescription>
              </div>
              <Button variant="outline" onClick={() => setSelectedPipeline(null)}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Pipeline Configuration */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <span className="text-sm text-muted-foreground">Trigger</span>
                  <p className="font-medium">{selectedPipeline.trigger}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Environment</span>
                  <p className="font-medium">{selectedPipeline.environment}</p>
                </div>
                <div>
                  <span className="text-sm text-muted-foreground">Status</span>
                  <Badge className={getStatusColor(selectedPipeline.status)}>
                    {selectedPipeline.status}
                  </Badge>
                </div>
              </div>

              {/* Pipeline Steps */}
              <div>
                <h4 className="font-medium mb-4">Pipeline Steps</h4>
                <div className="space-y-3">
                  {selectedPipeline.steps.map((step, index) => (
                    <div key={step.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getStatusColor(step.status)}`}>
                          {getStepIcon(step.type)}
                        </div>
                        <div>
                          <p className="font-medium">{step.name}</p>
                          <p className="text-sm text-muted-foreground">
                            Type: {step.type}
                            {step.duration && ` • Duration: ${step.duration}s`}
                          </p>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="bg-gray-100 dark:bg-gray-800 rounded p-2">
                          <pre className="text-xs overflow-x-auto">
                            {JSON.stringify(step.config, null, 2)}
                          </pre>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pipeline Actions */}
              <div className="flex items-center space-x-4 pt-4 border-t">
                <Button onClick={() => runPipeline(selectedPipeline.id)}>
                  <Play className="w-4 h-4 mr-2" />
                  Run Pipeline
                </Button>
                <Button variant="outline">
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
                <Button variant="outline">
                  <Settings className="w-4 h-4 mr-2" />
                  Configure
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}