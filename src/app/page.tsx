'use client';

import { useState } from 'react';
import {
  Search,
  Filter,
  Download,
  Bookmark,
  CheckCircle,
  AlertTriangle,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  MoreHorizontal,
  Bell,
  Home,
  Users,
  Settings,
  RefreshCw,
  Archive,
  Upload,
  FolderOpen,
  User,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface AssetItem {
  id: string;
  title: string;
  image: string;
  status: 'approved' | 'not-approved';
  tags: string[];
  category: string;
}

const mockAssets: AssetItem[] = [
  {
    id: '1',
    title: 'Go-to-Market-Pitch',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/11d88cda68cf609d726197fe0a011e1514a472a2?width=876',
    status: 'approved',
    tags: ['PPTX', 'PDF', 'Newly added'],
    category: 'Presentation Templates',
  },
  {
    id: '2',
    title: 'Investor_Deck_July2025',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/d9a7e6dba4b2ab5b877ee7a4a95b89bc0a06cc92?width=2114',
    status: 'approved',
    tags: ['PPTX', 'PDF'],
    category: 'Presentation Templates',
  },
  {
    id: '3',
    title: 'FeatureLaunch_Roadmap',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/c6bcd1aa3309d9cd2d0d0c00860323a3306ff325?width=866',
    status: 'approved',
    tags: ['PPTX', 'PDF'],
    category: 'Presentation Templates',
  },
  {
    id: '4',
    title: 'PodcastRoom_Illustration1',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/c4947058c8987915738eee0a4600a5ed51d0f6a6?width=928',
    status: 'not-approved',
    tags: ['PNG', 'JPG'],
    category: 'Images & Media',
  },
  {
    id: '5',
    title: 'SnapPodAI_LogoKit',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/a0344a367c06abc69ebf0ca87405001334d2b0c5?width=924',
    status: 'approved',
    tags: ['ZIP'],
    category: 'Images & Media',
  },
  {
    id: '6',
    title: 'SnapPodAI_Product_Brief',
    image:
      'https://api.builder.io/api/v1/image/assets/TEMP/fe51b68b623f31dbf8e8230ab05855f8197618ca?width=904',
    status: 'approved',
    tags: ['DOCX'],
    category: 'Documents',
  },
];

const sidebarItems = [
  { icon: Home, label: 'Home', active: false },
  { icon: Users, label: 'Users', active: false },
  { icon: Settings, label: 'Settings', active: false },
  { icon: RefreshCw, label: 'Sync', active: false },
  { icon: FolderOpen, label: 'Archive', active: true },
  { icon: Upload, label: 'Upload', active: false },
  { icon: Archive, label: 'Library', active: false },
];

const initialProjects = [
  { name: 'Coastal Seven', checked: false },
  { name: 'SnapPod AI', checked: true },
  { name: 'Agentosaur', checked: false },
  { name: 'QAsaur', checked: false },
  { name: 'Brandasaur', checked: false },
  { name: 'QA Garden', checked: false },
];

const initialCategories = [
  { name: 'Presentation Templates', checked: false },
  { name: 'Images & Media', checked: false },
  { name: 'Icons', checked: false },
  { name: 'Logos', checked: false },
  { name: 'Brand Kit', checked: false },
  { name: 'Videos', checked: false },
  { name: 'Documents', checked: false },
  { name: 'Marketing Assets', checked: false },
];

const fileTypes = ['PDF', 'PPTX', 'PNG', 'JPG', 'MP4', 'SVG', 'AI', 'PSD'];

export default function AssetLibrary() {
  const [searchQuery, setSearchQuery] = useState('');
  const [projects, setProjects] = useState(initialProjects);
  const [categories, setCategories] = useState(initialCategories);
  const [expandedSections, setExpandedSections] = useState({
    projects: true,
    categories: true,
    fileTypes: true,
    uploadedBy: false,
    dateRange: false,
    approvalStatus: false,
  });

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const toggleProject = (index: number) => {
    setProjects(prev =>
      prev.map((project, i) =>
        i === index ? { ...project, checked: !project.checked } : project
      )
    );
  };

  const toggleCategory = (index: number) => {
    setCategories(prev =>
      prev.map((category, i) =>
        i === index ? { ...category, checked: !category.checked } : category
      )
    );
  };

  const filteredAssets = mockAssets.filter(asset =>
    asset.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className='min-h-screen bg-[#0C0C0C] text-white relative overflow-hidden'>
      {/* Background blur effects */}
      <div className='absolute inset-0 pointer-events-none'>
        <div className='absolute -top-80 -left-60 w-[1042px] h-[1042px] rounded-full bg-[#3C6E87] opacity-56 blur-[132px]' />
        <div className='absolute -top-80 right-20 w-[1002px] h-[1002px] rounded-full bg-[#F5B841] opacity-56 blur-[132px]' />
        <div className='absolute -top-[400px] left-60 w-[1317px] h-[1317px] rounded-full bg-[#A16AE8] opacity-56 blur-[132px]' />
      </div>

      <div className='relative z-10 flex'>
        {/* Sidebar */}
        <div className='w-24 h-screen bg-[#161616] border-r border-[#3A3A3A] shadow-lg flex flex-col items-center py-8'>
          {/* Logo */}
          <div className='w-11 h-11 mb-12'>
            <img
              src='https://api.builder.io/api/v1/image/assets/TEMP/71a0517228ded75240c2d0256c25318fef456052?width=88'
              alt='Logo'
              className='w-full h-full object-contain'
            />
          </div>

          {/* Navigation */}
          <nav className='flex flex-col gap-8 mb-auto'>
            {sidebarItems.map((item, index) => (
              <div key={index} className='relative'>
                {item.active && (
                  <div className='absolute left-0 top-0 w-2 h-12 bg-[#16BAAD] rounded-r-xl -ml-6' />
                )}
                <button
                  className={`w-12 h-12 flex items-center justify-center rounded-xl transition-colors ${
                    item.active ? 'bg-[#2D2D2D]' : 'hover:bg-[#2D2D2D]/50'
                  }`}
                >
                  <item.icon className='w-8 h-8' />
                </button>
              </div>
            ))}
          </nav>

          {/* User Avatar */}
          <div className='w-11 h-11 rounded-full bg-[#7AAFFF] overflow-hidden'>
            <div className='w-full h-full bg-gradient-to-br from-blue-400 to-blue-600' />
          </div>
        </div>

        {/* Filters Sidebar */}
        <div className='w-80 h-screen bg-gradient-to-b from-[#1C1C1A] to-[#101010] border-r border-[#4C4C4C] overflow-y-auto'>
          <div className='p-6'>
            {/* Header */}
            <div className='flex items-center gap-3 mb-8'>
              <Filter className='w-8 h-8' />
              <h2 className='text-xl font-bold'>Filters</h2>
            </div>

            {/* Search */}
            <div className='relative mb-8'>
              <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60' />
              <input
                type='text'
                placeholder='Search'
                className='w-full h-16 pl-12 pr-4 bg-gradient-to-r from-[#2E2E2E] to-[#292929] rounded-xl border border-[#4C4C4C] text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#16BAAD]'
              />
            </div>

            {/* Projects Section */}
            <div className='mb-8'>
              <button
                onClick={() => toggleSection('projects')}
                className='flex items-center justify-between w-full mb-4'
              >
                <h3 className='text-xl font-bold'>Projects</h3>
                {expandedSections.projects ? (
                  <ChevronUp className='w-6 h-6' />
                ) : (
                  <ChevronDown className='w-6 h-6' />
                )}
              </button>
              {expandedSections.projects && (
                <div className='space-y-4'>
                  {projects.map((project, index) => (
                    <label
                      key={index}
                      className='flex items-center gap-3 cursor-pointer'
                    >
                      <div className='relative'>
                        <input
                          type='checkbox'
                          checked={project.checked}
                          onChange={() => toggleProject(index)}
                          className='sr-only'
                        />
                        <div
                          className={`w-6 h-6 rounded border-2 border-white flex items-center justify-center ${
                            project.checked
                              ? 'bg-gradient-to-r from-[#16BAAD] to-[#12E0C5]'
                              : ''
                          }`}
                        >
                          {project.checked && (
                            <CheckCircle className='w-4 h-4 text-white' />
                          )}
                        </div>
                      </div>
                      <span className='text-white'>{project.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Categories Section */}
            <div className='mb-8'>
              <button
                onClick={() => toggleSection('categories')}
                className='flex items-center justify-between w-full mb-4'
              >
                <h3 className='text-xl font-bold'>Category</h3>
                {expandedSections.categories ? (
                  <ChevronUp className='w-6 h-6' />
                ) : (
                  <ChevronDown className='w-6 h-6' />
                )}
              </button>
              {expandedSections.categories && (
                <div className='space-y-4'>
                  {categories.map((category, index) => (
                    <label
                      key={index}
                      className='flex items-center gap-3 cursor-pointer'
                    >
                      <div className='relative'>
                        <input
                          type='checkbox'
                          checked={category.checked}
                          onChange={() => toggleCategory(index)}
                          className='sr-only'
                        />
                        <div
                          className={`w-6 h-6 rounded border-2 border-white flex items-center justify-center ${
                            category.checked
                              ? 'bg-gradient-to-r from-[#16BAAD] to-[#12E0C5]'
                              : ''
                          }`}
                        >
                          {category.checked && (
                            <CheckCircle className='w-4 h-4 text-white' />
                          )}
                        </div>
                      </div>
                      <span className='text-white'>{category.name}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* File Types Section */}
            <div className='mb-8'>
              <button
                onClick={() => toggleSection('fileTypes')}
                className='flex items-center justify-between w-full mb-4'
              >
                <h3 className='text-xl font-bold'>File Type</h3>
                {expandedSections.fileTypes ? (
                  <ChevronUp className='w-6 h-6' />
                ) : (
                  <ChevronDown className='w-6 h-6' />
                )}
              </button>
              {expandedSections.fileTypes && (
                <div className='space-y-4'>
                  {fileTypes.map((type, index) => (
                    <label
                      key={index}
                      className='flex items-center gap-3 cursor-pointer'
                    >
                      <div className='w-6 h-6 rounded border-2 border-white' />
                      <span className='text-white'>{type}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className='flex gap-4 mt-12'>
              <Button
                variant='outline'
                className='flex-1 bg-gradient-to-r from-[#2E2E2E] to-[#292929] border-[#16BAAD] text-[#16BAAD] hover:bg-[#16BAAD]/10'
              >
                Reset
              </Button>
              <Button className='flex-1 bg-gradient-to-r from-[#16BAAD] to-[#12E0C5] hover:opacity-90'>
                Apply Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className='flex-1 overflow-hidden'>
          {/* Header */}
          <div className='flex items-center justify-between p-8 border-b border-[#3A3A3A]'>
            <div className='flex items-center gap-6'>
              <button className='p-2 hover:bg-white/10 rounded-lg transition-colors'>
                <ArrowLeft className='w-6 h-6' />
              </button>
              <h1 className='text-2xl font-medium'>Asset Library</h1>
            </div>

            <div className='flex items-center gap-4'>
              <div className='relative'>
                <Search className='absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60' />
                <input
                  type='text'
                  placeholder='Search all assets'
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className='w-96 h-16 pl-12 pr-4 bg-gradient-to-r from-[#2E2E2E] to-[#292929] rounded-xl border border-[#4C4C4C] text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-[#16BAAD]'
                />
              </div>

              <button className='p-2 hover:bg-white/10 rounded-lg transition-colors'>
                <Bell className='w-8 h-8' />
              </button>

              <div className='flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-[#1C1C1A] to-[#101010] rounded-xl border border-[#4C4C4C]'>
                <div className='w-8 h-8 rounded-full bg-[#7AAFFF]' />
                <span className='text-white'>Coastal Seven Consulting</span>
                <ChevronDown className='w-5 h-5 text-white' />
              </div>
            </div>
          </div>

          {/* Content Area */}
          <div className='p-8 h-[calc(100vh-120px)] overflow-y-auto'>
            <div className='mb-8'>
              <div className='flex items-center justify-between mb-4'>
                <h2 className='text-2xl font-medium'>All Results</h2>
                <button className='p-4 bg-gradient-to-r from-[#2E2E2E] to-[#292929] rounded-xl hover:opacity-80 transition-opacity'>
                  <MoreHorizontal className='w-6 h-6' />
                </button>
              </div>
            </div>

            {/* Presentation Templates Section */}
            <div className='mb-12'>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-xl font-medium'>Presentation Templates</h3>
                <ChevronUp className='w-7 h-7' />
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {filteredAssets
                  .filter(asset => asset.category === 'Presentation Templates')
                  .map(asset => (
                    <AssetCard key={asset.id} asset={asset} />
                  ))}
              </div>
            </div>

            {/* Images & Media Section */}
            <div className='mb-12'>
              <div className='flex items-center justify-between mb-6'>
                <h3 className='text-xl font-medium'>Images & Media</h3>
                <ChevronUp className='w-7 h-7' />
              </div>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {filteredAssets
                  .filter(asset => asset.category === 'Images & Media')
                  .map(asset => (
                    <AssetCard key={asset.id} asset={asset} />
                  ))}
              </div>
            </div>

            {/* Documents Section */}
            <div className='mb-12'>
              <h3 className='text-xl font-bold mb-6'>Documents</h3>

              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {filteredAssets
                  .filter(asset => asset.category === 'Documents')
                  .map(asset => (
                    <AssetCard key={asset.id} asset={asset} />
                  ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AssetCard({ asset }: { asset: AssetItem }) {
  return (
    <Card className='bg-gradient-to-b from-[#1C1C1A] to-[#101010] border-[#4C4C4C] overflow-hidden hover:border-[#16BAAD]/50 transition-all duration-300 group'>
      <div className='aspect-[16/10] bg-white overflow-hidden'>
        <img
          src={asset.image}
          alt={asset.title}
          className='w-full h-full object-cover'
        />
      </div>

      <CardContent className='p-5'>
        <div className='flex items-start justify-between mb-3'>
          <h4 className='text-lg font-semibold text-white truncate flex-1 mr-2'>
            {asset.title}
          </h4>
          <div className='flex items-center gap-1 shrink-0'>
            {asset.status === 'approved' ? (
              <>
                <CheckCircle className='w-6 h-6 text-[#27AE60]' />
                <span className='text-sm text-white'>Approved</span>
              </>
            ) : (
              <>
                <AlertTriangle className='w-6 h-6 text-[#FFE32D]' />
                <span className='text-sm text-white'>Not approved</span>
              </>
            )}
          </div>
        </div>

        <div className='flex flex-wrap gap-2 mb-4'>
          {asset.tags.map((tag, index) => (
            <span
              key={index}
              className='px-2 py-1 text-sm bg-gradient-to-r from-[#2E2E2E] to-[#292929] rounded text-white'
            >
              {tag}
            </span>
          ))}
        </div>

        <div className='flex gap-3'>
          <Button className='flex-1 bg-gradient-to-r from-[#2E2E2E] to-[#292929] border border-[#16BAAD] text-[#16BAAD] hover:bg-[#16BAAD]/10'>
            View Details
          </Button>
          <Button
            size='icon'
            className='bg-gradient-to-r from-[#2E2E2E] to-[#292929] hover:opacity-80'
          >
            <Download className='w-5 h-5' />
          </Button>
          <Button
            size='icon'
            className='bg-gradient-to-r from-[#2E2E2E] to-[#292929] hover:opacity-80'
          >
            <Bookmark className='w-5 h-5' />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
