import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageSquare,
  Search,
  Clock,
  Send,
  ChevronRight,
  Package,
} from 'lucide-react';
import { mockInquiries } from '@/lib/mockData';
import { useApp } from '@/App';
import { StatusChip } from '@/components/StatusChip';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';

export function Inquiries() {
  const { userRole } = useApp();
  const navigate = useNavigate();
  const [selectedInquiry, setSelectedInquiry] = useState(mockInquiries[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredInquiries = mockInquiries.filter((inquiry) =>
    inquiry.machineName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inquiry.buyerName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;
    // In a real app, this would send the message to the backend
    setNewMessage('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Inquiries</h2>
        <p className="mt-1 text-slate-500">
          {userRole === 'seller'
            ? 'Manage conversations with potential buyers'
            : 'Track your machine inquiries'}
        </p>
      </div>

      {/* Main Content */}
      <div className="grid h-[calc(100vh-240px)] grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Inquiry List */}
        <Card className="lg:col-span-1">
          <CardHeader className="pb-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search inquiries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-360px)]">
              <div className="divide-y divide-slate-100">
                {filteredInquiries.map((inquiry) => (
                  <button
                    key={inquiry.id}
                    onClick={() => setSelectedInquiry(inquiry)}
                    className={`w-full p-4 text-left transition-colors hover:bg-slate-50 ${
                      selectedInquiry?.id === inquiry.id ? 'bg-blue-50' : ''
                    }`}
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <StatusChip status={inquiry.status} />
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="h-3 w-3" />
                        {new Date(inquiry.updatedAt).toLocaleDateString()}
                      </span>
                    </div>
                    <p className="font-medium text-slate-900">{inquiry.machineName}</p>
                    <p className="text-sm text-slate-500">
                      {userRole === 'seller' ? inquiry.buyerName : 'Your inquiry'}
                    </p>
                    <p className="mt-1 truncate text-xs text-slate-500">
                      {inquiry.messages[inquiry.messages.length - 1]?.content}
                    </p>
                  </button>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Chat View */}
        <Card className="flex flex-col lg:col-span-2">
          {selectedInquiry ? (
            <>
              {/* Chat Header */}
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-blue-100 text-blue-700">
                        {userRole === 'seller'
                          ? selectedInquiry.buyerName.split(' ').map((n) => n[0]).join('')
                          : 'HM'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-slate-900">
                        {userRole === 'seller' ? selectedInquiry.buyerName : 'Hans Mueller'}
                      </p>
                      <p className="text-sm text-slate-500">
                        {userRole === 'seller'
                          ? selectedInquiry.buyerCompany
                          : 'Mueller Druckmaschinen GmbH'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusChip status={selectedInquiry.status} />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => navigate(`/machines/${selectedInquiry.machineId}`)}
                    >
                      <Package className="mr-2 h-4 w-4" />
                      View Machine
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {/* Machine Info Banner */}
                  <div
                    className="flex cursor-pointer items-center gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 transition-colors hover:bg-slate-100"
                    onClick={() => navigate(`/machines/${selectedInquiry.machineId}`)}
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100">
                      <Package className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-slate-900">{selectedInquiry.machineName}</p>
                      <p className="text-sm text-slate-500">View machine details</p>
                    </div>
                    <ChevronRight className="h-5 w-5 text-slate-400" />
                  </div>

                  <Separator />

                  {/* Message Thread */}
                  {selectedInquiry.messages.map((message) => {
                    const isOwnMessage =
                      (userRole === 'seller' && message.senderId === 'seller-001') ||
                      (userRole === 'buyer' && message.senderId === 'buyer-001');

                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-4 ${
                            isOwnMessage
                              ? 'bg-blue-600 text-white'
                              : 'border border-slate-200 bg-white'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p
                            className={`mt-2 text-xs ${
                              isOwnMessage ? 'text-blue-200' : 'text-slate-500'
                            }`}
                          >
                            {new Date(message.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="border-t p-4">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    className="min-h-[80px] resize-none"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleSendMessage();
                      }
                    }}
                  />
                  <Button
                    className="h-auto bg-blue-600 hover:bg-blue-700"
                    onClick={handleSendMessage}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <MessageSquare className="mb-4 h-12 w-12 text-slate-300" />
              <h3 className="text-lg font-semibold text-slate-900">No conversation selected</h3>
              <p className="mt-1 text-slate-500">Choose an inquiry from the list to start chatting</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
