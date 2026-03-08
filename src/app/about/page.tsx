import { Card } from '@/components/ui'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-secondary-off-white">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-secondary-dark-gray mb-4">
              关于 Yimate
            </h1>
            <p className="text-xl text-secondary-medium-gray max-w-2xl mx-auto">
              专为留学生打造的租房与室友匹配平台
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Mission */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-4">
            我们的使命
          </h2>
          <p className="text-secondary-medium-gray leading-relaxed">
            Yimate 致力于解决留学生在租房和寻找室友过程中遇到的种种困难。我们相信，每个留学生都应该能够轻松找到安全、舒适、性价比高的房源，并与志同道合的人成为室友。
          </p>
        </Card>

        {/* Story */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-4">
            我们的故事
          </h2>
          <p className="text-secondary-medium-gray leading-relaxed mb-4">
            Yimate 由一群曾在美国留学的学生创立。我们深刻体会到留学生在租房时面临的信息不对称、语言障碍、文化差异等问题。
          </p>
          <p className="text-secondary-medium-gray leading-relaxed">
            通过多年的经验积累和技术投入，我们打造了这样一个平台，帮助留学生更高效地找到理想房源和合适的室友。
          </p>
        </Card>

        {/* Values */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-6">
            核心价值观
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: '用户至上',
                description: '始终把用户的需求放在首位，不断优化产品体验',
              },
              {
                title: '安全可靠',
                description: '严格审核房源信息，保障用户交易安全',
              },
              {
                title: '诚信透明',
                description: '提供真实、准确的房源信息，不做虚假宣传',
              },
              {
                title: '持续创新',
                description: '不断引入新技术，提升服务质量和效率',
              },
            ].map((value) => (
              <div key={value.title} className="p-4 bg-secondary-off-white rounded-lg">
                <h3 className="font-semibold text-secondary-dark-gray mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-secondary-medium-gray">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Team */}
        <Card className="p-8 mb-8">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-6">
            团队成员
          </h2>
          <p className="text-secondary-medium-gray leading-relaxed mb-6">
            我们的团队由来自斯坦福、MIT、哈佛等顶尖学府的前留学生组成，拥有丰富的互联网行业经验和深刻的留学生需求洞察。
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: '张明', role: '创始人 & CEO', school: 'Stanford' },
              { name: '李华', role: '联合创始人 & CTO', school: 'MIT' },
              { name: '王芳', role: '运营总监', school: 'UCLA' },
            ].map((member) => (
              <div key={member.name} className="text-center p-4">
                <div className="w-20 h-20 mx-auto mb-3 bg-primary-blue rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-semibold text-secondary-dark-gray">
                  {member.name}
                </h3>
                <p className="text-sm text-secondary-medium-gray">
                  {member.role}
                </p>
                <p className="text-xs text-primary-blue">
                  {member.school}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* Stats */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-secondary-dark-gray mb-6">
            数据一览
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '5000+', label: '活跃房源' },
              { number: '2000+', label: '注册用户' },
              { number: '50+', label: '合作大学' },
              { number: '98%', label: '用户满意度' },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-4">
                <div className="text-3xl font-bold text-primary-blue mb-1">
                  {stat.number}
                </div>
                <div className="text-sm text-secondary-medium-gray">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
