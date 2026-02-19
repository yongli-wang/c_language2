-- MySQL dump 10.13  Distrib 5.7.44, for Linux (x86_64)
--
-- Host: localhost    Database: edu_platform
-- ------------------------------------------------------
-- Server version	5.7.44

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `edu_platform`
--

/*!40000 DROP DATABASE IF EXISTS `edu_platform`*/;

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `edu_platform` /*!40100 DEFAULT CHARACTER SET utf8mb4 */;

USE `edu_platform`;



DROP TABLE IF EXISTS `discussxuexiqiuzhu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `discussxuexiqiuzhu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint(20) NOT NULL COMMENT '关联表id',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `avatarurl` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `nickname` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户名',
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '评论内容',
  `reply` longtext COLLATE utf8mb4_unicode_ci COMMENT '回复内容',
  `thumbsupnum` int(11) DEFAULT '0' COMMENT '赞',
  `crazilynum` int(11) DEFAULT '0' COMMENT '踩',
  `istop` int(11) DEFAULT '0' COMMENT '置顶(1:置顶,0:非置顶)',
  `tuserids` longtext COLLATE utf8mb4_unicode_ci COMMENT '赞用户ids',
  `cuserids` longtext COLLATE utf8mb4_unicode_ci COMMENT '踩用户ids',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='学习求助评论表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `discussxuexiqiuzhu`
--

LOCK TABLES `discussxuexiqiuzhu` WRITE;
/*!40000 ALTER TABLE `discussxuexiqiuzhu` DISABLE KEYS */;
INSERT INTO `discussxuexiqiuzhu` (`addtime`,`refid`,`userid`,`avatarurl`,`nickname`,`content`,`reply`,`thumbsupnum`,`crazilynum`,`istop`,`tuserids`,`cuserids`) VALUES
('2026-01-23 10:15:00',1,62,'file/yonghu_陈雨1.jpg','陈雨','指针和数组在C语言中的区别是什么？数组名是指向首元素的常量指针吗？求大神解答！',NULL,3,0,0,'61,63,64',NULL),
('2026-01-23 10:22:00',1,63,'file/yonghu_高磊1.jpg','高磊','建议先理解malloc和free的用法，这是C语言动态内存管理的核心。可以看看《C程序设计语言》的指针章节。',NULL,5,0,1,'61,62,64,65,66',NULL),
('2026-01-23 10:35:00',2,64,'file/yonghu_胡斌1.jpg','胡斌','可以用strlen()函数获取字符串长度，记得包含string.h头文件。注意strlen不包含结束符\\0。',NULL,2,0,0,'62,65',NULL),
('2026-01-23 10:48:00',2,65,'file/yonghu_田甜1.jpg','田甜','结构体定义时注意内存对齐问题，可以用sizeof查看实际占用空间。不同编译器对齐规则可能不同。',NULL,4,0,0,'61,63,64,67',NULL),
('2026-01-23 11:05:00',3,66,'file/yonghu_郑凯1.jpg','郑凯','推荐使用gdb调试，可以单步执行查看变量值。命令：gcc -g xxx.c 然后 gdb ./a.out，用n单步、p打印变量。',NULL,6,0,1,'61,62,63,64,65,67',NULL),
('2026-01-23 11:18:00',3,67,'file/yonghu_黄伟1.jpg','黄伟','这个问题可能是scanf的缓冲区问题，试试用getchar()清空缓冲区，或者用fflush(stdin)。',NULL,2,0,0,'62,64',NULL),
('2026-01-23 11:30:00',4,61,'file/yonghu_邓丽1.jpg','邓丽','递归实现斐波那契数列是经典的C语言练习题，注意递归深度过大会栈溢出，可以改用循环或尾递归优化。',NULL,3,0,0,'63,65,66',NULL),
('2026-01-23 11:45:00',4,68,'file/yonghu_孙悦1.jpg','孙悦','建议多看谭浩强《C程序设计》的指针章节，配合实践写几个小项目，比如链表、栈的实现。',NULL,4,0,0,'61,62,64,67',NULL),
('2026-01-23 12:00:00',5,69,'file/yonghu_宋超1.jpg','宋超','文件操作记得用fclose关闭文件句柄，否则可能造成资源泄漏。建议用fopen的返回值检查是否打开成功。',NULL,2,0,0,'63,66',NULL),
('2026-01-23 12:15:00',5,70,'file/yonghu_朱琳1.jpg','朱琳','预处理#define和typedef的区别：define是文本替换，typedef是类型别名。宏定义没有类型检查，typedef更安全。',NULL,5,0,0,'61,62,64,65,67',NULL);
/*!40000 ALTER TABLE `discussxuexiqiuzhu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `discussziyuanxinxi`
--

DROP TABLE IF EXISTS `discussziyuanxinxi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `discussziyuanxinxi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint(20) NOT NULL COMMENT '关联表id',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `avatarurl` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `nickname` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户名',
  `score` double DEFAULT NULL COMMENT '评分',
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '评论内容',
  `reply` longtext COLLATE utf8mb4_unicode_ci COMMENT '回复内容',
  `thumbsupnum` int(11) DEFAULT '0' COMMENT '赞',
  `crazilynum` int(11) DEFAULT '0' COMMENT '踩',
  `istop` int(11) DEFAULT '0' COMMENT '置顶(1:置顶,0:非置顶)',
  `tuserids` longtext COLLATE utf8mb4_unicode_ci COMMENT '赞用户ids',
  `cuserids` longtext COLLATE utf8mb4_unicode_ci COMMENT '踩用户ids',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='资源信息评论表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `discussziyuanxinxi`
--

LOCK TABLES `discussziyuanxinxi` WRITE;
/*!40000 ALTER TABLE `discussziyuanxinxi` DISABLE KEYS */;
INSERT INTO `discussziyuanxinxi` (`addtime`,`refid`,`userid`,`avatarurl`,`nickname`,`score`,`content`,`reply`,`thumbsupnum`,`crazilynum`,`istop`,`tuserids`,`cuserids`) VALUES
('2026-01-23 14:10:00',1,62,'file/yonghu_陈雨1.jpg','陈雨',5.0,'if-else和switch讲得很清楚，配合练习题很快就掌握了条件分支的写法，非常适合入门！',NULL,4,0,0,'61,63,64,65',NULL),
('2026-01-23 14:25:00',1,64,'file/yonghu_胡斌1.jpg','胡斌',4.5,'else if的嵌套逻辑讲得不错，建议补充一下短路求值的例子，对理解&&和||很有帮助。',NULL,2,0,0,'62,66',NULL),
('2026-01-23 14:40:00',2,63,'file/yonghu_高磊1.jpg','高磊',5.0,'数组指针和普通指针的区别终于搞懂了！int (*p)[5]这种写法一开始看不懂，多练几遍就理解了。',NULL,5,0,1,'61,62,64,65,67',NULL),
('2026-01-23 14:55:00',2,66,'file/yonghu_郑凯1.jpg','郑凯',4.0,'内存地址分析部分很有用，建议增加二维数组与指针的对应关系图，会更直观。',NULL,3,0,0,'61,63,65',NULL),
('2026-01-23 15:10:00',3,65,'file/yonghu_田甜1.jpg','田甜',4.5,'位运算效率高，适合做标志位和权限判断。异或交换两数不借助临时变量，很巧妙！',NULL,4,0,0,'62,64,67,68',NULL),
('2026-01-23 15:25:00',3,67,'file/yonghu_黄伟1.jpg','黄伟',5.0,'左移右移相当于乘除2的幂，在嵌入式开发中经常用到，资源很实用。',NULL,3,0,0,'61,63,66',NULL),
('2026-01-23 15:40:00',4,61,'file/yonghu_邓丽1.jpg','邓丽',5.0,'变量命名规则和类型选择讲得很细，char、int、float的字节数对比很清晰，适合零基础学习。',NULL,5,0,1,'62,63,64,65,66',NULL),
('2026-01-23 15:55:00',4,68,'file/yonghu_孙悦1.jpg','孙悦',4.5,'建议补充一下static和extern的作用域说明，对理解多文件编程很有帮助。',NULL,2,0,0,'64,67',NULL),
('2026-01-23 16:10:00',5,69,'file/yonghu_宋超1.jpg','宋超',4.5,'冒泡排序和选择排序的代码示例很经典，数组越界问题提醒得很及时，新手容易踩坑。',NULL,3,0,0,'61,62,65',NULL),
('2026-01-23 16:25:00',5,70,'file/yonghu_朱琳1.jpg','朱琳',5.0,'数组名是常量指针这点讲得很透，配合sizeof和strlen的区别一起学，收获很大！',NULL,4,0,0,'63,64,66,67',NULL);
/*!40000 ALTER TABLE `discussziyuanxinxi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exampaper`
--

DROP TABLE IF EXISTS `exampaper`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `exampaper` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '试卷名称',
  `time` int(11) NOT NULL COMMENT '考试时长(分钟)',
  `status` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '启用' COMMENT '试卷状态',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='C语言题库';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exampaper`
--

LOCK TABLES `exampaper` WRITE;
/*!40000 ALTER TABLE `exampaper` DISABLE KEYS */;
INSERT INTO `exampaper` VALUES (1,'2026-01-23 09:50:42','C语言基础测试',90,'启用'),(2,'2026-01-23 09:50:42','C语言指针进阶',60,'启用'),(3,'2026-01-23 09:50:42','C语言综合练习',120,'启用');
/*!40000 ALTER TABLE `exampaper` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `examquestion`
--

DROP TABLE IF EXISTS `examquestion`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `examquestion` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `paperid` bigint(20) NOT NULL COMMENT '试卷id（外键）',
  `papername` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '试卷名称',
  `questionname` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '试题名称',
  `options` longtext COLLATE utf8mb4_unicode_ci COMMENT '选项，json字符串',
  `score` bigint(20) DEFAULT '0' COMMENT '分值',
  `answer` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '正确答案',
  `analysis` longtext COLLATE utf8mb4_unicode_ci COMMENT '答案解析',
  `type` bigint(20) DEFAULT NULL COMMENT '试题类型',
  `sequence` bigint(20) DEFAULT NULL COMMENT '试题排序，值越大排越前面',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='试题管理';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `examquestion`
--

LOCK TABLES `examquestion` WRITE;
/*!40000 ALTER TABLE `examquestion` DISABLE KEYS */;
INSERT INTO `examquestion` VALUES (1,'2026-01-23 09:50:42',1,'C语言基础测试','C语言中int类型在32位系统占多少字节？','[{\"text\":\"2\",\"code\":\"A\"},{\"text\":\"4\",\"code\":\"B\"},{\"text\":\"8\",\"code\":\"C\"},{\"text\":\"由编译器决定\",\"code\":\"D\"}]',10,'B','int在32位系统通常为4字节，64位系统也是4字节',0,1),(2,'2026-01-23 09:50:42',1,'C语言基础测试','下列哪个是C语言合法的标识符？','[{\"text\":\"2abc\",\"code\":\"A\"},{\"text\":\"_count\",\"code\":\"B\"},{\"text\":\"int\",\"code\":\"C\"},{\"text\":\"a-b\",\"code\":\"D\"}]',10,'B','标识符以字母或下划线开头，不能以数字开头，int是关键字',0,2),(3,'2026-01-23 09:50:42',1,'C语言基础测试','指针变量存储的是什么？','[{\"text\":\"变量的值\",\"code\":\"A\"},{\"text\":\"变量的地址\",\"code\":\"B\"},{\"text\":\"变量名\",\"code\":\"C\"},{\"text\":\"变量类型\",\"code\":\"D\"}]',15,'B','指针存储的是内存地址，通过*可解引用获取值',0,3),(4,'2026-01-23 09:50:42',1,'C语言基础测试','strlen(\"hello\")的返回值是？','[{\"text\":\"4\",\"code\":\"A\"},{\"text\":\"5\",\"code\":\"B\"},{\"text\":\"6\",\"code\":\"C\"},{\"text\":\"不确定\",\"code\":\"D\"}]',10,'B','strlen不包含结束符\\\\0，hello共5个字符',0,4),(5,'2026-01-23 09:50:42',1,'C语言基础测试','数组下标从几开始？','[{\"text\":\"-1\",\"code\":\"A\"},{\"text\":\"0\",\"code\":\"B\"},{\"text\":\"1\",\"code\":\"C\"},{\"text\":\"可自定义\",\"code\":\"D\"}]',10,'B','C语言数组下标从0开始',0,5);
/*!40000 ALTER TABLE `examquestion` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `examquestionbank`
--

DROP TABLE IF EXISTS `examquestionbank`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `examquestionbank` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `questionname` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '试题名称',
  `options` longtext COLLATE utf8mb4_unicode_ci COMMENT '选项，json字符串',
  `score` bigint(20) DEFAULT '0' COMMENT '分值',
  `answer` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '正确答案',
  `analysis` longtext COLLATE utf8mb4_unicode_ci COMMENT '答案解析',
  `type` bigint(20) DEFAULT NULL COMMENT '试题类型',
  `sequence` bigint(20) DEFAULT NULL COMMENT '试题排序，值越大排越前面',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='试题库管理';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `examquestionbank`
--

LOCK TABLES `examquestionbank` WRITE;
/*!40000 ALTER TABLE `examquestionbank` DISABLE KEYS */;
INSERT INTO `examquestionbank` VALUES (1,'2026-01-23 09:50:42','malloc和free分别用于什么？','[{\"text\":\"分配内存、释放内存\",\"code\":\"A\"},{\"text\":\"打开文件、关闭文件\",\"code\":\"B\"},{\"text\":\"创建线程、销毁线程\",\"code\":\"C\"},{\"text\":\"分配栈、释放栈\",\"code\":\"D\"}]',10,'A','malloc动态分配堆内存，free释放对应内存，需成对使用',0,1),(2,'2026-01-23 09:50:42','结构体成员访问用哪个运算符？','[{\"text\":\". 和 ->\",\"code\":\"A\"},{\"text\":\"* 和 &\",\"code\":\"B\"},{\"text\":\"+ 和 -\",\"code\":\"C\"},{\"text\":\"= 和 ==\",\"code\":\"D\"}]',10,'A','结构体用.访问，指针用->访问',0,2),(3,'2026-01-23 09:50:42','#include <stdio.h>中stdio.h是什么？','[{\"text\":\"变量名\",\"code\":\"A\"},{\"text\":\"头文件名\",\"code\":\"B\"},{\"text\":\"函数名\",\"code\":\"C\"},{\"text\":\"宏定义\",\"code\":\"D\"}]',10,'B','头文件包含函数声明和宏定义，stdio.h提供标准输入输出',0,3),(4,'2026-01-23 09:50:42','switch中case后跟什么类型？','[{\"text\":\"只能是int\",\"code\":\"A\"},{\"text\":\"整型常量或常量表达式\",\"code\":\"B\"},{\"text\":\"任意表达式\",\"code\":\"C\"},{\"text\":\"字符串\",\"code\":\"D\"}]',10,'B','case后必须是整型常量或常量表达式，不能是变量',0,4),(5,'2026-01-23 09:50:42','sizeof是函数还是运算符？','[{\"text\":\"函数\",\"code\":\"A\"},{\"text\":\"运算符\",\"code\":\"B\"},{\"text\":\"宏\",\"code\":\"C\"},{\"text\":\"关键字\",\"code\":\"D\"}]',10,'B','sizeof是编译时运算符，在编译期确定结果',0,5),(6,'2026-01-23 09:50:42','字符串结束符是什么？','[{\"text\":\"\\\\n\",\"code\":\"A\"},{\"text\":\"\\\\0\",\"code\":\"B\"},{\"text\":\"\\\\t\",\"code\":\"C\"},{\"text\":\"空格\",\"code\":\"D\"}]',10,'B','C语言字符串以\\\\0结尾，strlen不包含结束符',0,6),(7,'2026-01-23 09:50:42','static局部变量的特点？','[{\"text\":\"每次调用重新初始化\",\"code\":\"A\"},{\"text\":\"只初始化一次，值在调用间保留\",\"code\":\"B\"},{\"text\":\"存储在栈上\",\"code\":\"C\"},{\"text\":\"可被其他文件访问\",\"code\":\"D\"}]',15,'B','static局部变量存储在静态区，只初始化一次',0,7),(8,'2026-01-23 09:50:42','&运算符的作用？','[{\"text\":\"逻辑与\",\"code\":\"A\"},{\"text\":\"取地址\",\"code\":\"B\"},{\"text\":\"按位与\",\"code\":\"C\"},{\"text\":\"引用\",\"code\":\"D\"}]',10,'B','单目&是取地址，双目&是按位与',0,8),(9,'2026-01-23 09:50:42','void*指针可以做什么？','[{\"text\":\"直接解引用\",\"code\":\"A\"},{\"text\":\"存储任意类型地址，使用前需强制转换\",\"code\":\"B\"},{\"text\":\"进行指针运算\",\"code\":\"C\"},{\"text\":\"作为函数返回值\",\"code\":\"D\"}]',10,'B','void*是通用指针，可存任意地址，使用前需转为具体类型',0,9),(10,'2026-01-23 09:50:42','递归函数必须有？','[{\"text\":\"多个参数\",\"code\":\"A\"},{\"text\":\"递归终止条件\",\"code\":\"B\"},{\"text\":\"静态变量\",\"code\":\"C\"},{\"text\":\"返回值\",\"code\":\"D\"}]',10,'B','递归必须有终止条件，否则无限递归导致栈溢出',0,10);
/*!40000 ALTER TABLE `examquestionbank` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `examrecord`
--

DROP TABLE IF EXISTS `examrecord`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `examrecord` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `paperid` bigint(20) NOT NULL COMMENT '试卷id（外键）',
  `papername` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '试卷名称',
  `questionid` bigint(20) NOT NULL COMMENT '试题id（外键）',
  `questionname` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '试题名称',
  `type` bigint(20) DEFAULT NULL COMMENT '试题类型',
  `ismark` bigint(20) DEFAULT NULL COMMENT '是否批卷',
  `options` longtext COLLATE utf8mb4_unicode_ci COMMENT '选项，json字符串',
  `score` bigint(20) DEFAULT '0' COMMENT '分值',
  `answer` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '正确答案',
  `analysis` longtext COLLATE utf8mb4_unicode_ci COMMENT '答案解析',
  `myscore` bigint(20) DEFAULT '0' COMMENT '试题得分',
  `myanswer` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '考生答案',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='考试记录';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `examrecord`
--

LOCK TABLES `examrecord` WRITE;
/*!40000 ALTER TABLE `examrecord` DISABLE KEYS */;
INSERT INTO `examrecord` (`addtime`,`username`,`paperid`,`papername`,`questionid`,`questionname`,`type`,`ismark`,`options`,`score`,`answer`,`analysis`,`myscore`,`myanswer`,`userid`) VALUES
('2026-01-23 15:30:00','112',1,'C语言基础测试',1,'C语言中int类型在32位系统占多少字节？',0,1,'[{\"text\":\"4\",\"code\":\"B\"}]',10,'B','int在32位系统通常为4字节',10,'B',61),
('2026-01-23 15:30:00','112',1,'C语言基础测试',2,'下列哪个是C语言合法的标识符？',0,1,'[{\"text\":\"_count\",\"code\":\"B\"}]',10,'B','标识符以字母或下划线开头',10,'B',61),
('2026-01-23 15:30:00','118',1,'C语言基础测试',1,'C语言中int类型在32位系统占多少字节？',0,1,'[{\"text\":\"2\",\"code\":\"A\"}]',10,'B','int在32位系统通常为4字节',0,'A',62);
/*!40000 ALTER TABLE `examrecord` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `fenlei`
--

DROP TABLE IF EXISTS `fenlei`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `fenlei` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `fenlei` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='分类';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `fenlei`
--

LOCK TABLES `fenlei` WRITE;
/*!40000 ALTER TABLE `fenlei` DISABLE KEYS */;
INSERT INTO `fenlei` VALUES (1,'2026-01-23 09:50:42','流程控制'),(2,'2026-01-23 09:50:42','指针进阶'),(3,'2026-01-23 09:50:42','位运算'),(4,'2026-01-23 09:50:42','基础语法'),(5,'2026-01-23 09:50:42','数据结构'),(6,'2026-01-23 09:50:42','核心概念'),(7,'2026-01-23 09:50:42','复合类型'),(8,'2026-01-23 09:50:42','内存管理'),(9,'2026-01-23 09:50:42','文件操作'),(10,'2026-01-23 09:50:42','变量特性');
/*!40000 ALTER TABLE `fenlei` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `forum`
--

DROP TABLE IF EXISTS `forum`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `forum` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `title` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '帖子标题',
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '帖子内容',
  `parentid` bigint(20) DEFAULT NULL COMMENT '父节点id',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户名',
  `avatarurl` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `isdone` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '状态',
  `is_top` int(11) DEFAULT '0' COMMENT '是否置顶',
  `top_time` datetime DEFAULT NULL COMMENT '置顶时间',
  `type_name` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类名称',
  `cover` longtext COLLATE utf8mb4_unicode_ci COMMENT '封面',
  `is_anonymous` int(11) DEFAULT '0' COMMENT '是否匿名',
  `is_del` int(11) DEFAULT '0' COMMENT '是否删除',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='论坛交流';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `forum`
--

LOCK TABLES `forum` WRITE;
/*!40000 ALTER TABLE `forum` DISABLE KEYS */;
INSERT INTO `forum` VALUES (1,'2026-01-23 09:50:42','指针和数组的区别与联系','分享C语言中指针与数组的关系，数组名是指向首元素的常量指针，以及指针运算的注意事项。',0,61,'邓丽','file/yonghu_邓丽1.jpg','开放',1,'2026-01-23 17:50:42','C语言基础','',0,0),(2,'2026-01-23 09:50:42','malloc内存泄漏如何排查','讨论动态内存分配后忘记free导致的内存泄漏问题，推荐valgrind等工具的使用方法。',0,62,'陈雨','file/yonghu_陈雨1.jpg','开放',0,NULL,'指针与内存','',0,0),(3,'2026-01-23 09:50:42','用C实现单链表','从零实现单链表的增删改查，包含头插法、尾插法以及常见笔试题思路分享。',0,63,'高磊','file/yonghu_高磊1.jpg','开放',0,NULL,'数据结构','',0,0),(4,'2026-01-23 09:50:42','冒泡排序优化写法','分享冒泡排序的优化版本，减少不必要的比较次数，附完整代码。',0,64,'胡斌','file/yonghu_胡斌1.jpg','开放',0,NULL,'算法讨论','',0,0),(5,'2026-01-23 09:50:42','gdb调试段错误','遇到Segmentation fault如何用gdb定位问题，bt查看调用栈、core dump分析。',0,65,'田甜','file/yonghu_田甜1.jpg','开放',0,NULL,'调试技巧','',0,0),(6,'2026-01-23 09:50:42','头文件重复包含问题','#ifndef #define #endif 防止头文件重复包含的原理和最佳实践。',0,66,'郑凯','file/yonghu_郑凯1.jpg','开放',0,NULL,'编译链接','',0,0),(7,'2026-01-23 09:50:42','qsort函数用法详解','stdlib.h中qsort的四个参数含义，以及如何编写比较函数对结构体排序。',0,67,'黄伟','file/yonghu_黄伟1.jpg','开放',0,NULL,'标准库','',0,0),(8,'2026-01-23 09:50:42','谭浩强C程序设计学习笔记','学习谭浩强教材的笔记整理，重点是指针和结构体章节的难点总结。',0,68,'孙悦','file/yonghu_孙悦1.jpg','开放',0,NULL,'学习心得','',0,0),(9,'2026-01-23 09:50:42','scanf缓冲区问题求助','输入数字后紧接着gets读取字符串会读到换行符，如何清空缓冲区？',0,69,'宋超','file/yonghu_宋超1.jpg','开放',0,NULL,'问题求助','',0,0),(10,'2026-01-23 09:50:42','结构体内存对齐规则','讨论不同编译器下的对齐规则，#pragma pack的用法，如何计算结构体大小。',0,70,'朱琳','file/yonghu_朱琳1.jpg','开放',0,NULL,'指针与内存','',0,0);
/*!40000 ALTER TABLE `forum` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `forum_report`
--

DROP TABLE IF EXISTS `forum_report`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `forum_report` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `forum_id` bigint(20) DEFAULT NULL COMMENT '论坛Id',
  `title` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '帖子标题',
  `report_userid` bigint(20) NOT NULL COMMENT '举报人id',
  `report_username` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '举报人账号',
  `reported_userid` bigint(20) NOT NULL COMMENT '被举报人id',
  `reported_username` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '被举报人账号',
  `reason` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '举报原因',
  `images` longtext COLLATE utf8mb4_unicode_ci COMMENT '举报图片',
  `suggestion` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '处理建议',
  `status` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待处理' COMMENT '处理状态',
  `report_type` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '主题帖举报' COMMENT '举报类型',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='论坛举报';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `forum_report`
--

LOCK TABLES `forum_report` WRITE;
/*!40000 ALTER TABLE `forum_report` DISABLE KEYS */;
INSERT INTO `forum_report` VALUES (1,'2026-01-23 10:20:00',3,'用C实现单链表',62,'118',63,'117','帖子内容与标题不符，疑似灌水','','建议管理员核实后删除或要求修改','已处理','主题帖举报',62),(2,'2026-01-23 11:00:00',9,'scanf缓冲区问题求助',64,'119',69,'113','重复发帖，同一问题已有多人解答','','建议合并到原帖或删除重复内容','待处理','主题帖举报',64);
/*!40000 ALTER TABLE `forum_report` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `forum_type`
--

DROP TABLE IF EXISTS `forum_type`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `forum_type` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `type_name` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类名称',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='论坛类型';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `forum_type`
--

LOCK TABLES `forum_type` WRITE;
/*!40000 ALTER TABLE `forum_type` DISABLE KEYS */;
INSERT INTO `forum_type` VALUES (1,'2026-01-23 09:50:42','C语言基础'),(2,'2026-01-23 09:50:42','指针与内存'),(3,'2026-01-23 09:50:42','数据结构'),(4,'2026-01-23 09:50:42','算法讨论'),(5,'2026-01-23 09:50:42','项目实战'),(6,'2026-01-23 09:50:42','调试技巧'),(7,'2026-01-23 09:50:42','编译链接'),(8,'2026-01-23 09:50:42','标准库'),(9,'2026-01-23 09:50:42','学习心得'),(10,'2026-01-23 09:50:42','问题求助');
/*!40000 ALTER TABLE `forum_type` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `jiaoshi`
--

DROP TABLE IF EXISTS `jiaoshi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `jiaoshi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `jiaoshigonghao` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '教师工号',
  `mima` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `jiaoshixingming` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '教师姓名',
  `touxiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `lianxidianhua` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系电话',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '回复内容',
  `yuanxiao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '院校',
  `jiaoshoukecheng` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '教授课程',
  PRIMARY KEY (`id`),
  UNIQUE KEY `jiaoshigonghao` (`jiaoshigonghao`)
) ENGINE=InnoDB AUTO_INCREMENT=101 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='教师';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `jiaoshi`
--

LOCK TABLES `jiaoshi` WRITE;
/*!40000 ALTER TABLE `jiaoshi` DISABLE KEYS */;
INSERT INTO `jiaoshi` VALUES (91,'2026-01-23 09:50:42','112','123456','邓丽','file/jiaoshi_邓丽1.jpg,file/jiaoshi_邓丽2.jpg,file/jiaoshi_邓丽3.jpg','13900139022','是','','河南师范大学','C语言程序设计'),(92,'2026-01-23 09:50:42','118','123456','陈雨','file/jiaoshi_陈雨1.jpg,file/jiaoshi_陈雨2.jpg,file/jiaoshi_陈雨3.jpg','13400134006','是','','安徽师范大学','C语言与数据结构'),(93,'2026-01-23 09:50:42','117','123456','高磊','file/jiaoshi_高磊1.jpg,file/jiaoshi_高磊2.jpg,file/jiaoshi_高磊3.jpg','13300133017','是','','江西师范大学','C语言基础'),(94,'2026-01-23 09:50:42','119','123456','胡斌','file/jiaoshi_胡斌1.jpg,file/jiaoshi_胡斌2.jpg,file/jiaoshi_胡斌3.jpg','13500135015','是','','北京师范大学','C语言进阶'),(95,'2026-01-23 09:50:42','121','123456','田甜','file/jiaoshi_田甜1.jpg,file/jiaoshi_田甜2.jpg,file/jiaoshi_田甜3.jpg','13200132018','是','','重庆师范大学','C语言实验'),(96,'2026-01-23 09:50:42','116','123456','郑凯','file/jiaoshi_郑凯1.jpg,file/jiaoshi_郑凯2.jpg,file/jiaoshi_郑凯3.jpg','13100131009','是','','云南师范大学','C语言与算法'),(97,'2026-01-23 09:50:42','111','123456','黄伟','file/jiaoshi_黄伟1.jpg,file/jiaoshi_黄伟2.jpg,file/jiaoshi_黄伟3.jpg','13300133007','是','','山西师范大学','C语言课程设计'),(98,'2026-01-23 09:50:42','114','123456','孙悦','file/jiaoshi_孙悦1.jpg,file/jiaoshi_孙悦2.jpg,file/jiaoshi_孙悦3.jpg','13000130010','是','','苏州大学','C语言指针专题'),(99,'2026-01-23 09:50:42','113','123456','宋超','file/jiaoshi_宋超1.jpg,file/jiaoshi_宋超2.jpg,file/jiaoshi_宋超3.jpg','13800138021','是','','广西师范大学','C语言综合实训'),(100,'2026-01-23 09:50:42','115','123456','朱琳','file/jiaoshi_朱琳1.jpg,file/jiaoshi_朱琳2.jpg,file/jiaoshi_朱琳3.jpg','13600136014','是','','华中科技大学','C语言与嵌入式');
/*!40000 ALTER TABLE `jiaoshi` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `menu`
--

DROP TABLE IF EXISTS `menu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `menu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `menujson` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '菜单',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='菜单';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `menu`
--

LOCK TABLES `menu` WRITE;
/*!40000 ALTER TABLE `menu` DISABLE KEYS */;
INSERT INTO `menu` VALUES (1,'2026-01-23 09:50:42','[{\"backMenu\":[{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-album\",\"buttons\":[\"查看\"],\"classname\":\"forumReport\",\"menu\":\"论坛举报\",\"menuJump\":\"列表\",\"tableName\":\"forum_report\"}],\"fontClass\":\"icon-common11\",\"menu\":\"论坛举报管理\",\"unicode\":\"&#xeded;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\"],\"classname\":\"examrecord\",\"menu\":\"错题本\",\"menuJump\":\"22\",\"tableName\":\"examrecord\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-news\",\"buttons\":[\"查看\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"menuJump\":\"12\",\"tableName\":\"exampaper\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"批卷\"],\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\"],\"classname\":\"examrecord\",\"menu\":\"考试记录\",\"tableName\":\"examrecord\"}],\"menu\":\"考试管理\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"appFrontIcon\":\"cuIcon-discover\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"classname\":\"xuexiqiuzhu\",\"menu\":\"学习求助\",\"menuJump\":\"列表\",\"tableName\":\"xuexiqiuzhu\"}],\"fontClass\":\"icon-common29\",\"menu\":\"学习求助管理\",\"unicode\":\"&#xee2e;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"forum\",\"menu\":\"我的发布\",\"menuJump\":\"14\",\"tableName\":\"forum\"}],\"menu\":\"论坛管理\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-camera\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"storeup\",\"menu\":\"我的收藏\",\"menuJump\":\"1\",\"tableName\":\"storeup\"}],\"fontClass\":\"icon-common1\",\"menu\":\"我的收藏管理\",\"unicode\":\"&#xeda3;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-explore\",\"buttons\":[\"查看\"],\"classname\":\"popupRemind\",\"menu\":\"弹窗提醒\",\"menuJump\":\"列表\",\"tableName\":\"popup_remind\"}],\"fontClass\":\"icon-common31\",\"menu\":\"弹窗提醒管理\",\"unicode\":\"&#xee48;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\",\"点击次数统计\",\"评论数统计\",\"收藏数统计\",\"查看评论\",\"首页总数\"],\"appFrontIcon\":\"cuIcon-taxi\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"classname\":\"ziyuanxinxi\",\"menu\":\"资源信息\",\"menuJump\":\"列表\",\"tableName\":\"ziyuanxinxi\"}],\"fontClass\":\"icon-common23\",\"menu\":\"资源信息管理\",\"unicode\":\"&#xee05;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-addressbook\",\"buttons\":[\"查看\",\"新增\",\"查看评论\"],\"classname\":\"xuexiqiuzhu\",\"menu\":\"学习求助\",\"menuJump\":\"列表\",\"tableName\":\"xuexiqiuzhu\"}],\"menu\":\"学习求助管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"新增\"],\"classname\":\"ziyuanxinxi\",\"menu\":\"资源信息\",\"menuJump\":\"列表\",\"tableName\":\"ziyuanxinxi\"}],\"menu\":\"资源信息管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-flashlightopen\",\"buttons\":[\"查看\"],\"classname\":\"youzhiziyuan\",\"menu\":\"优质资源\",\"menuJump\":\"列表\",\"tableName\":\"youzhiziyuan\"}],\"menu\":\"优质资源管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-skin\",\"buttons\":[\"查看\",\"新增\"],\"classname\":\"forum\",\"menu\":\"论坛交流\",\"menuJump\":\"列表\",\"tableName\":\"forum\"}],\"menu\":\"论坛交流\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-clothes\",\"buttons\":[\"查看\"],\"classname\":\"news\",\"menu\":\"系统公告\",\"menuJump\":\"列表\",\"tableName\":\"news\"}],\"menu\":\"新闻资讯管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-medal\",\"buttons\":[\"查看\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"menuJump\":\"12\",\"tableName\":\"exampaper\"}],\"menu\":\"考试管理\"}],\"hasBackLogin\":\"否\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"是\",\"hasFrontRegister\":\"是\",\"pathName\":\"yonghu\",\"roleName\":\"用户\",\"tableName\":\"yonghu\"},{\"backMenu\":[{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-explore\",\"buttons\":[\"查看\"],\"classname\":\"popupRemind\",\"menu\":\"弹窗提醒\",\"menuJump\":\"列表\",\"tableName\":\"popup_remind\"}],\"fontClass\":\"icon-common31\",\"menu\":\"弹窗提醒管理\",\"unicode\":\"&#xee48;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"批卷\"],\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"批卷\"],\"classname\":\"examrecord\",\"menu\":\"考试记录\",\"tableName\":\"examrecord\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\"],\"classname\":\"examrecord\",\"menu\":\"错题本\",\"menuJump\":\"22\",\"tableName\":\"examrecord\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-news\",\"buttons\":[\"查看\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"menuJump\":\"12\",\"tableName\":\"exampaper\"}],\"menu\":\"考试管理\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"classname\":\"forum\",\"menu\":\"论坛交流\",\"tableName\":\"forum\"}],\"menu\":\"论坛管理\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"appFrontIcon\":\"cuIcon-similar\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"classname\":\"examquestion\",\"menu\":\"试题管理\",\"menuJump\":\"列表\",\"tableName\":\"examquestion\"}],\"fontClass\":\"icon-common6\",\"menu\":\"试题管理\",\"unicode\":\"&#xedad;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"首页总数\"],\"appFrontIcon\":\"cuIcon-attentionfavor\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"首页总数\"],\"classname\":\"youzhiziyuan\",\"menu\":\"优质资源\",\"menuJump\":\"列表\",\"tableName\":\"youzhiziyuan\"}],\"fontClass\":\"icon-common36\",\"menu\":\"优质资源管理\",\"unicode\":\"&#xee9f;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"appFrontIcon\":\"cuIcon-discover\",\"buttons\":[\"查看\",\"查看评论\"],\"classname\":\"xuexiqiuzhu\",\"menu\":\"学习求助\",\"menuJump\":\"列表\",\"tableName\":\"xuexiqiuzhu\"}],\"fontClass\":\"icon-common29\",\"menu\":\"学习求助管理\",\"unicode\":\"&#xee2e;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"组卷\",\"调查统计\"],\"appFrontIcon\":\"cuIcon-news\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"组卷\",\"调查统计\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"tableName\":\"exampaper\"}],\"fontClass\":\"icon-common47\",\"menu\":\"试卷管理\",\"unicode\":\"&#xef63;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"appFrontIcon\":\"cuIcon-goods\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"classname\":\"examquestionbank\",\"menu\":\"试题库管理\",\"menuJump\":\"列表\",\"tableName\":\"examquestionbank\"}],\"fontClass\":\"icon-common42\",\"menu\":\"试题库管理\",\"unicode\":\"&#xef24;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\",\"点击次数统计\",\"评论数统计\",\"收藏数统计\",\"查看评论\",\"首页总数\"],\"appFrontIcon\":\"cuIcon-taxi\",\"buttons\":[\"查看\",\"审核\",\"点击次数统计\",\"评论数统计\",\"收藏数统计\",\"查看评论\",\"首页总数\"],\"classname\":\"ziyuanxinxi\",\"menu\":\"资源信息\",\"menuJump\":\"列表\",\"tableName\":\"ziyuanxinxi\"}],\"fontClass\":\"icon-common23\",\"menu\":\"资源信息管理\",\"unicode\":\"&#xee05;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-addressbook\",\"buttons\":[\"查看\",\"新增\",\"查看评论\"],\"classname\":\"xuexiqiuzhu\",\"menu\":\"学习求助\",\"menuJump\":\"列表\",\"tableName\":\"xuexiqiuzhu\"}],\"menu\":\"学习求助管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"新增\"],\"classname\":\"ziyuanxinxi\",\"menu\":\"资源信息\",\"menuJump\":\"列表\",\"tableName\":\"ziyuanxinxi\"}],\"menu\":\"资源信息管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-flashlightopen\",\"buttons\":[\"查看\"],\"classname\":\"youzhiziyuan\",\"menu\":\"优质资源\",\"menuJump\":\"列表\",\"tableName\":\"youzhiziyuan\"}],\"menu\":\"优质资源管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-skin\",\"buttons\":[\"查看\",\"新增\"],\"classname\":\"forum\",\"menu\":\"论坛交流\",\"menuJump\":\"列表\",\"tableName\":\"forum\"}],\"menu\":\"论坛交流\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-clothes\",\"buttons\":[\"查看\"],\"classname\":\"news\",\"menu\":\"系统公告\",\"menuJump\":\"列表\",\"tableName\":\"news\"}],\"menu\":\"新闻资讯管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-medal\",\"buttons\":[\"查看\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"menuJump\":\"12\",\"tableName\":\"exampaper\"}],\"menu\":\"考试管理\"}],\"hasBackLogin\":\"是\",\"hasBackRegister\":\"是\",\"hasFrontLogin\":\"否\",\"hasFrontRegister\":\"否\",\"pathName\":\"jiaoshi\",\"roleName\":\"教师\",\"tableName\":\"jiaoshi\"},{\"backMenu\":[{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"appFrontIcon\":\"cuIcon-discover\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"classname\":\"xuexiqiuzhu\",\"menu\":\"学习求助\",\"menuJump\":\"列表\",\"tableName\":\"xuexiqiuzhu\"}],\"fontClass\":\"icon-common29\",\"menu\":\"学习求助管理\",\"unicode\":\"&#xee2e;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"组卷\",\"调查统计\"],\"appFrontIcon\":\"cuIcon-news\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"组卷\",\"调查统计\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"tableName\":\"exampaper\"}],\"fontClass\":\"icon-common47\",\"menu\":\"试卷管理\",\"unicode\":\"&#xef63;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"appFrontIcon\":\"cuIcon-goods\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"classname\":\"examquestionbank\",\"menu\":\"试题库管理\",\"menuJump\":\"列表\",\"tableName\":\"examquestionbank\"}],\"fontClass\":\"icon-common42\",\"menu\":\"试题库管理\",\"unicode\":\"&#xef24;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-full\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"forumType\",\"menu\":\"论坛类型\",\"menuJump\":\"列表\",\"tableName\":\"forum_type\"}],\"fontClass\":\"icon-common6\",\"menu\":\"论坛类型管理\",\"unicode\":\"&#xedad;\"},{\"child\":[{\"allButtons\":[\"查看\",\"修改\"],\"appFrontIcon\":\"cuIcon-pay\",\"buttons\":[\"查看\",\"修改\"],\"classname\":\"sensitiveWord\",\"menu\":\"敏感词\",\"menuJump\":\"列表\",\"tableName\":\"sensitive_word\"}],\"fontClass\":\"icon-common32\",\"menu\":\"敏感词管理\",\"unicode\":\"&#xee66;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"批卷\"],\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"批卷\"],\"classname\":\"examrecord\",\"menu\":\"考试记录\",\"tableName\":\"examrecord\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\"],\"classname\":\"examrecord\",\"menu\":\"错题本\",\"menuJump\":\"22\",\"tableName\":\"examrecord\"},{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-news\",\"buttons\":[\"查看\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"menuJump\":\"12\",\"tableName\":\"exampaper\"}],\"menu\":\"考试管理\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\"],\"appFrontIcon\":\"cuIcon-list\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\"],\"classname\":\"jiaoshi\",\"menu\":\"教师\",\"menuJump\":\"列表\",\"tableName\":\"jiaoshi\"}],\"fontClass\":\"icon-user2\",\"menu\":\"教师管理\",\"unicode\":\"&#xef98;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"课程类型统计\",\"首页总数\",\"首页统计\"],\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"课程类型统计\",\"首页总数\",\"首页统计\"],\"classname\":\"fenlei\",\"menu\":\"分类\",\"menuJump\":\"列表\",\"tableName\":\"fenlei\"}],\"fontClass\":\"icon-common8\",\"menu\":\"分类管理\",\"unicode\":\"&#xedb6;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"appFrontIcon\":\"cuIcon-similar\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"打印\",\"导出\"],\"classname\":\"examquestion\",\"menu\":\"试题管理\",\"menuJump\":\"列表\",\"tableName\":\"examquestion\"}],\"fontClass\":\"icon-common6\",\"menu\":\"试题管理\",\"unicode\":\"&#xedad;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"yonghu\",\"menu\":\"用户\",\"menuJump\":\"列表\",\"tableName\":\"yonghu\"}],\"fontClass\":\"icon-user3\",\"menu\":\"用户管理\",\"unicode\":\"&#xef99;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-album\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"forumReport\",\"menu\":\"论坛举报\",\"menuJump\":\"列表\",\"tableName\":\"forum_report\"}],\"fontClass\":\"icon-common11\",\"menu\":\"论坛举报管理\",\"unicode\":\"&#xeded;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"首页总数\"],\"appFrontIcon\":\"cuIcon-attentionfavor\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"首页总数\"],\"classname\":\"youzhiziyuan\",\"menu\":\"优质资源\",\"menuJump\":\"列表\",\"tableName\":\"youzhiziyuan\"}],\"fontClass\":\"icon-common36\",\"menu\":\"优质资源管理\",\"unicode\":\"&#xee9f;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-full\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"users\",\"menu\":\"管理员\",\"menuJump\":\"列表\",\"tableName\":\"users\"}],\"fontClass\":\"icon-user2\",\"menu\":\"管理员管理\",\"unicode\":\"&#xef98;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"appFrontIcon\":\"cuIcon-paint\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"查看评论\"],\"classname\":\"forum\",\"menu\":\"论坛交流\",\"tableName\":\"forum\"}],\"menu\":\"论坛管理\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-explore\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"popupRemind\",\"menu\":\"弹窗提醒\",\"menuJump\":\"列表\",\"tableName\":\"popup_remind\"}],\"fontClass\":\"icon-common31\",\"menu\":\"弹窗提醒管理\",\"unicode\":\"&#xee48;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\",\"点击次数统计\",\"评论数统计\",\"收藏数统计\",\"查看评论\",\"首页总数\"],\"appFrontIcon\":\"cuIcon-taxi\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\",\"审核\",\"点击次数统计\",\"评论数统计\",\"收藏数统计\",\"查看评论\",\"首页总数\"],\"classname\":\"ziyuanxinxi\",\"menu\":\"资源信息\",\"menuJump\":\"列表\",\"tableName\":\"ziyuanxinxi\"}],\"fontClass\":\"icon-common23\",\"menu\":\"资源信息管理\",\"unicode\":\"&#xee05;\"},{\"child\":[{\"allButtons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"appFrontIcon\":\"cuIcon-flashlightopen\",\"buttons\":[\"新增\",\"查看\",\"修改\",\"删除\"],\"classname\":\"news\",\"menu\":\"系统公告\",\"menuJump\":\"列表\",\"tableName\":\"news\"}],\"fontClass\":\"icon-common14\",\"menu\":\"系统公告管理\",\"unicode\":\"&#xedfb;\"}],\"frontMenu\":[{\"child\":[{\"appFrontIcon\":\"cuIcon-addressbook\",\"buttons\":[\"查看\",\"新增\",\"查看评论\"],\"classname\":\"xuexiqiuzhu\",\"menu\":\"学习求助\",\"menuJump\":\"列表\",\"tableName\":\"xuexiqiuzhu\"}],\"menu\":\"学习求助管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-copy\",\"buttons\":[\"查看\",\"新增\"],\"classname\":\"ziyuanxinxi\",\"menu\":\"资源信息\",\"menuJump\":\"列表\",\"tableName\":\"ziyuanxinxi\"}],\"menu\":\"资源信息管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-flashlightopen\",\"buttons\":[\"查看\"],\"classname\":\"youzhiziyuan\",\"menu\":\"优质资源\",\"menuJump\":\"列表\",\"tableName\":\"youzhiziyuan\"}],\"menu\":\"优质资源管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-skin\",\"buttons\":[\"查看\",\"新增\"],\"classname\":\"forum\",\"menu\":\"论坛交流\",\"menuJump\":\"列表\",\"tableName\":\"forum\"}],\"menu\":\"论坛交流\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-clothes\",\"buttons\":[\"查看\"],\"classname\":\"news\",\"menu\":\"系统公告\",\"menuJump\":\"列表\",\"tableName\":\"news\"}],\"menu\":\"新闻资讯管理\"},{\"child\":[{\"appFrontIcon\":\"cuIcon-medal\",\"buttons\":[\"查看\"],\"classname\":\"exampaper\",\"menu\":\"C语言题库\",\"menuJump\":\"12\",\"tableName\":\"exampaper\"}],\"menu\":\"考试管理\"}],\"hasBackLogin\":\"是\",\"hasBackRegister\":\"否\",\"hasFrontLogin\":\"否\",\"hasFrontRegister\":\"否\",\"pathName\":\"users\",\"roleName\":\"管理员\",\"tableName\":\"users\"}]');
/*!40000 ALTER TABLE `menu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `news`
--

DROP TABLE IF EXISTS `news`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `news` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `title` varchar(32) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '标题',
  `introduction` longtext COLLATE utf8mb4_unicode_ci COMMENT '简介',
  `picture` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '图片',
  `content` longtext COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统公告';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `news`
--

LOCK TABLES `news` WRITE;
/*!40000 ALTER TABLE `news` DISABLE KEYS */;
INSERT INTO `news` VALUES (1,'2026-01-23 09:50:41','C语言课程资源平台正式上线','平台公告','file/newsPicture1.jpg','基于Web的C语言程序设计课程资源共享与交流平台已正式上线，提供资源分享、学习求助、在线考试、论坛交流等功能，欢迎同学们使用。'),(2,'2026-01-23 09:50:41','C语言基础测试试卷开放','考试通知','file/newsPicture2.jpg','新增C语言基础测试试卷，涵盖变量、指针、数组等知识点，限时90分钟，完成后可查看答案解析。'),(3,'2026-01-23 09:50:41','指针与内存专题资源更新','资源更新','file/newsPicture3.jpg','指针进阶、数组指针、指针数组等资源已更新，包含代码示例和内存布局图，建议配合练习巩固。'),(4,'2026-01-23 09:50:41','谭浩强C程序设计学习建议','学习指导','file/newsPicture4.jpg','建议按章节顺序学习：基础语法→流程控制→数组→函数→指针→结构体，每章配合平台练习题巩固。'),(5,'2026-01-23 09:50:41','gdb调试技巧分享','技术分享','file/newsPicture5.jpg','使用gcc -g编译后可用gdb调试，常用命令：run运行、break断点、next单步、print查看变量、bt查看调用栈。'),(6,'2026-01-23 09:50:41','malloc与free使用规范','内存管理','file/newsPicture6.jpg','动态分配内存后务必配对free，避免内存泄漏。建议使用后立即释放，或采用RAII思想封装。'),(7,'2026-01-23 09:50:41','结构体内存对齐说明','进阶知识','file/newsPicture7.jpg','结构体成员按对齐规则排列，可用sizeof查看实际大小。#pragma pack可调整对齐字节数。'),(8,'2026-01-23 09:50:41','C语言标准库常用函数','参考手册','file/newsPicture8.jpg','stdio.h：printf/scanf/fgets；string.h：strlen/strcpy/strcmp；stdlib.h：malloc/free/qsort。'),(9,'2026-01-23 09:50:41','论坛交流规范说明','社区规范','file/newsPicture9.jpg','发帖请选择正确分类，提问请描述清楚问题与代码，禁止灌水、抄袭，共同维护学习氛围。'),(10,'2026-01-23 09:50:41','期末复习资源汇总','复习指南','file/newsPicture10.jpg','平台已整理指针、结构体、文件操作等重点章节资源，建议结合错题本查漏补缺。');
/*!40000 ALTER TABLE `news` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `popup_remind`
--

DROP TABLE IF EXISTS `popup_remind`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `popup_remind` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `title` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '标题',
  `type` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '私人' COMMENT '类型',
  `brief` longtext COLLATE utf8mb4_unicode_ci COMMENT '简介',
  `content` longtext COLLATE utf8mb4_unicode_ci COMMENT '内容',
  `remind_time` datetime DEFAULT NULL COMMENT '提醒时间',
  `userid` bigint(20) NOT NULL COMMENT '发布人用户ID',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='弹窗提醒';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `popup_remind`
--

LOCK TABLES `popup_remind` WRITE;
/*!40000 ALTER TABLE `popup_remind` DISABLE KEYS */;
INSERT INTO `popup_remind` (`addtime`,`title`,`type`,`brief`,`content`,`remind_time`,`userid`) VALUES
('2026-01-23 09:50:42','C语言基础测试已开放','全局','平台新增C语言基础测试试卷，欢迎同学们参与练习。','试卷包含变量、指针、数组等基础知识点，限时90分钟，完成后可查看答案解析。','2026-01-23 10:00:00',1),
('2026-01-23 09:50:42','指针专题资源已更新','私人','您收藏的指针进阶资源有新的评论和补充内容。','建议复习int *p与int* p的写法区别，以及数组指针与指针数组的区分。','2026-01-24 09:00:00',61);
/*!40000 ALTER TABLE `popup_remind` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `sensitive_word`
--

DROP TABLE IF EXISTS `sensitive_word`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `sensitive_word` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `content` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '草' COMMENT '内容',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='敏感词';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `sensitive_word`
--

LOCK TABLES `sensitive_word` WRITE;
/*!40000 ALTER TABLE `sensitive_word` DISABLE KEYS */;
INSERT INTO `sensitive_word` VALUES (1,'2026-01-23 09:50:42','草'),(2,'2026-01-23 09:50:42','垃圾'),(3,'2026-01-23 09:50:42','抄袭');
/*!40000 ALTER TABLE `sensitive_word` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `storeup`
--

DROP TABLE IF EXISTS `storeup`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `storeup` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `refid` bigint(20) DEFAULT NULL COMMENT 'refid',
  `tablename` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '表名',
  `name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '名称',
  `picture` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `type` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '1' COMMENT '类型(1:收藏,21:赞,22:踩,31:竞拍参与,41:关注)',
  `inteltype` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '推荐类型',
  `remark` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '备注',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='我的收藏';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `storeup`
--

LOCK TABLES `storeup` WRITE;
/*!40000 ALTER TABLE `storeup` DISABLE KEYS */;
INSERT INTO `storeup` (`addtime`,`refid`,`tablename`,`name`,`picture`,`type`,`userid`) VALUES
('2026-01-23 10:00:00',1,'ziyuanxinxi','条件语句','','1',61),
('2026-01-23 10:05:00',2,'ziyuanxinxi','数组指针','','1',61),
('2026-01-23 10:10:00',3,'ziyuanxinxi','位运算','','1',62),
('2026-01-23 10:15:00',1,'youzhiziyuan','条件语句','','1',63),
('2026-01-23 10:20:00',1,'forum','指针和数组的区别与联系','','1',64),
('2026-01-23 10:25:00',4,'ziyuanxinxi','变量定义','','1',65),
('2026-01-23 10:30:00',5,'ziyuanxinxi','数组使用','','1',66);
/*!40000 ALTER TABLE `storeup` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `syslog`
--

DROP TABLE IF EXISTS `syslog`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `syslog` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `operation` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户操作',
  `method` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '请求方法',
  `params` longtext COLLATE utf8mb4_unicode_ci COMMENT '请求参数',
  `time` bigint(20) DEFAULT NULL COMMENT '请求时长(毫秒)',
  `ip` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT 'ip地址',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='操作日志';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `syslog`
--

LOCK TABLES `syslog` WRITE;
/*!40000 ALTER TABLE `syslog` DISABLE KEYS */;
INSERT INTO `syslog` (`addtime`,`username`,`operation`,`method`,`params`,`time`,`ip`) VALUES
('2026-01-23 09:51:00','admin','新增系统公告','POST','{\"title\":\"C语言课程资源平台上线\"}',125,'127.0.0.1'),
('2026-01-23 10:00:00','admin','新增C语言基础测试','POST','{\"name\":\"C语言基础测试\",\"time\":90}',98,'127.0.0.1'),
('2026-01-23 10:15:00','112','新增学习求助','POST','{\"biaoti\":\"指针和数组的区别\"}',156,'127.0.0.1'),
('2026-01-23 10:30:00','118','新增资源信息','POST','{\"ziyuanmingcheng\":\"条件语句\"}',203,'127.0.0.1'),
('2026-01-23 11:00:00','admin','删除论坛举报','DELETE','{\"id\":1}',87,'127.0.0.1');
/*!40000 ALTER TABLE `syslog` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `token`
--

DROP TABLE IF EXISTS `token`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `token` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `userid` bigint(20) NOT NULL COMMENT '用户id',
  `username` varchar(100) NOT NULL COMMENT '用户名',
  `tablename` varchar(100) DEFAULT NULL COMMENT '表名',
  `role` varchar(100) DEFAULT NULL COMMENT '角色',
  `token` varchar(200) NOT NULL COMMENT '密码',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '新增时间',
  `expiratedtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '过期时间',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8 COMMENT='token表';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `token`
--

LOCK TABLES `token` WRITE;
/*!40000 ALTER TABLE `token` DISABLE KEYS */;
INSERT INTO `token` VALUES (1,64,'119','yonghu','用户','bjw5zwyg0yvvxumxs63ucvvna2817o5r','2026-01-23 09:51:51','2026-01-23 10:51:51'),(2,1,'admin','users','管理员','kx8rjsj3x7o0mh4s94n7olkjtxvnrbkb','2026-01-23 09:52:04','2026-01-23 10:52:04');
/*!40000 ALTER TABLE `token` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `users` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `username` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `password` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `role` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '管理员' COMMENT '角色',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='管理员';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'2026-01-23 09:50:42','admin','admin','管理员');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `xuexiqiuzhu`
--

DROP TABLE IF EXISTS `xuexiqiuzhu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `xuexiqiuzhu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `yonghuzhanghao` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户账号',
  `yonghuxingming` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户姓名',
  `biaoti` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '标题',
  `qiuzhuneirong` longtext COLLATE utf8mb4_unicode_ci COMMENT '求助内容',
  `tupian` longtext COLLATE utf8mb4_unicode_ci COMMENT '图片',
  `fabushijian` datetime DEFAULT NULL COMMENT '发布时间',
  `discuss_number` int(11) DEFAULT '0' COMMENT '评论数',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='学习求助';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `xuexiqiuzhu`
--

LOCK TABLES `xuexiqiuzhu` WRITE;
/*!40000 ALTER TABLE `xuexiqiuzhu` DISABLE KEYS */;
INSERT INTO `xuexiqiuzhu` VALUES (1,'2026-01-23 09:50:42','112','邓丽','指针和数组的区别','学习C语言时对指针和数组的关系一直搞不清楚，数组名是指向首元素的常量指针吗？求大神解答！','file/xuexiqiuzhu_c1.jpg','2026-01-23 17:50:42',2),(2,'2026-01-23 09:50:42','118','陈雨','malloc和free的使用','动态分配内存后忘记free会导致内存泄漏，请问有什么好的习惯或工具可以避免？','file/xuexiqiuzhu_c2.jpg','2026-01-23 17:50:42',2),(3,'2026-01-23 09:50:42','117','高磊','strlen和sizeof的区别','strlen(\"hello\")和sizeof(\"hello\")分别返回什么？为什么？','file/xuexiqiuzhu_c3.jpg','2026-01-23 17:50:42',2),(4,'2026-01-23 09:50:42','119','胡斌','结构体内存对齐','定义结构体时不同成员顺序会影响总大小吗？内存对齐规则是什么？','file/xuexiqiuzhu_c4.jpg','2026-01-23 17:50:42',2),(5,'2026-01-23 09:50:42','121','田甜','gdb调试段错误','程序出现Segmentation fault，如何用gdb定位是哪一行出错？','file/xuexiqiuzhu_c5.jpg','2026-01-23 17:50:42',2),(6,'2026-01-23 09:50:42','116','郑凯','递归转循环','斐波那契数列用递归实现会栈溢出，如何改成循环或尾递归？','file/xuexiqiuzhu_c6.jpg','2026-01-23 17:50:42',2),(7,'2026-01-23 09:50:42','111','黄伟','文件读写fopen','用fopen打开文件失败返回NULL，如何正确判断并处理？','file/xuexiqiuzhu_c7.jpg','2026-01-23 17:50:42',2),(8,'2026-01-23 09:50:42','114','孙悦','#define和typedef区别','预处理#define和typedef定义类型别名有什么区别？哪个更推荐？','file/xuexiqiuzhu_c8.jpg','2026-01-23 17:50:42',2),(9,'2026-01-23 09:50:42','113','宋超','scanf缓冲区问题','输入数字后gets读字符串会读到换行，如何清空输入缓冲区？','file/xuexiqiuzhu_c9.jpg','2026-01-23 17:50:42',2),(10,'2026-01-23 09:50:42','115','朱琳','单链表实现','用C实现单链表的插入删除，头指针和头结点有什么区别？','file/xuexiqiuzhu_c10.jpg','2026-01-23 17:50:42',2);
/*!40000 ALTER TABLE `xuexiqiuzhu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `yonghu`
--

DROP TABLE IF EXISTS `yonghu`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `yonghu` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `yonghuzhanghao` varchar(16) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户账号',
  `mima` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '密码',
  `yonghuxingming` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户姓名',
  `touxiang` longtext COLLATE utf8mb4_unicode_ci COMMENT '头像',
  `xingbie` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '性别',
  `lianxidianhua` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '联系电话',
  PRIMARY KEY (`id`),
  UNIQUE KEY `yonghuzhanghao` (`yonghuzhanghao`)
) ENGINE=InnoDB AUTO_INCREMENT=71 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `yonghu`
--

LOCK TABLES `yonghu` WRITE;
/*!40000 ALTER TABLE `yonghu` DISABLE KEYS */;
INSERT INTO `yonghu` VALUES (61,'2026-01-23 09:50:41','112','123456','邓丽','file/yonghu_邓丽1.jpg,file/yonghu_邓丽2.jpg,file/yonghu_邓丽3.jpg','女','13900139022'),(62,'2026-01-23 09:50:41','118','123456','陈雨','file/yonghu_陈雨1.jpg,file/yonghu_陈雨2.jpg,file/yonghu_陈雨3.jpg','女','13400134006'),(63,'2026-01-23 09:50:41','117','123456','高磊','file/yonghu_高磊1.jpg,file/yonghu_高磊2.jpg,file/yonghu_高磊3.jpg','男','13300133017'),(64,'2026-01-23 09:50:41','119','123456','胡斌','file/yonghu_胡斌1.jpg,file/yonghu_胡斌2.jpg,file/yonghu_胡斌3.jpg','男','13500135015'),(65,'2026-01-23 09:50:41','121','123456','田甜','file/yonghu_田甜1.jpg,file/yonghu_田甜2.jpg,file/yonghu_田甜3.jpg','女','13200132018'),(66,'2026-01-23 09:50:41','116','123456','郑凯','file/yonghu_郑凯1.jpg,file/yonghu_郑凯2.jpg,file/yonghu_郑凯3.jpg','男','13100131009'),(67,'2026-01-23 09:50:41','111','123456','黄伟','file/yonghu_黄伟1.jpg,file/yonghu_黄伟2.jpg,file/yonghu_黄伟3.jpg','男','13300133007'),(68,'2026-01-23 09:50:41','114','123456','孙悦','file/yonghu_孙悦1.jpg,file/yonghu_孙悦2.jpg,file/yonghu_孙悦3.jpg','女','13000130010'),(69,'2026-01-23 09:50:41','113','123456','宋超','file/yonghu_宋超1.jpg,file/yonghu_宋超2.jpg,file/yonghu_宋超3.jpg','男','13800138021'),(70,'2026-01-23 09:50:41','115','123456','朱琳','file/yonghu_朱琳1.jpg,file/yonghu_朱琳2.jpg,file/yonghu_朱琳3.jpg','女','13600136014');
/*!40000 ALTER TABLE `yonghu` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `youzhiziyuan`
--

DROP TABLE IF EXISTS `youzhiziyuan`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `youzhiziyuan` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `ziyuanmingcheng` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '资源名称',
  `ziyuanjianjie` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '资源简介',
  `ziyuanfujian` longtext COLLATE utf8mb4_unicode_ci COMMENT '资源附件',
  `ziyuanshipin` longtext COLLATE utf8mb4_unicode_ci COMMENT '资源视频',
  `fabushijian` datetime DEFAULT NULL COMMENT '发布时间',
  `jiaoshigonghao` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '教师工号',
  `jiaoshixingming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '教师姓名',
  `hexinyufa` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '核心语法',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='优质资源';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `youzhiziyuan`
--

LOCK TABLES `youzhiziyuan` WRITE;
/*!40000 ALTER TABLE `youzhiziyuan` DISABLE KEYS */;
INSERT INTO `youzhiziyuan` VALUES (1,'2026-01-23 09:50:42','条件语句','if-else、switch多分支，掌握条件表达式与短路求值','','','2026-01-23 17:50:42','112','邓丽','if/else/switch/case/break'),(2,'2026-01-23 09:50:42','数组指针','int (*p)[5]与int *p[5]区别，二维数组与指针','','','2026-01-23 17:50:42','118','陈雨','int (*p)[n]; p=&arr'),(3,'2026-01-23 09:50:42','位运算','&|^~<<>>，标志位、权限判断、异或交换','','','2026-01-23 17:50:42','117','高磊','a&b|a^b|~a|a<<1'),(4,'2026-01-23 09:50:42','变量定义','int/char/float/double，变量命名规则，声明与定义','','','2026-01-23 17:50:42','119','胡斌','int a=10; char c'),(5,'2026-01-23 09:50:42','数组使用','一维二维数组，冒泡排序，数组越界，sizeof(arr)','','','2026-01-23 17:50:42','121','田甜','int arr[5]={1,2,3}'),(6,'2026-01-23 09:50:42','指针变量','&取地址 *解引用，野指针，指针运算','','','2026-01-23 17:50:42','116','郑凯','int *p=&a; *p=20'),(7,'2026-01-23 09:50:42','结构体','struct定义，.与->访问成员，内存对齐','','','2026-01-23 17:50:42','111','黄伟','struct S{int a;};'),(8,'2026-01-23 09:50:42','指针数组','char *strs[]存储多字符串，与数组指针区分','','','2026-01-23 17:50:42','114','孙悦','char *p[]'),(9,'2026-01-23 09:50:42','goto语句','goto label; 错误处理中的合理使用，避免滥用','','','2026-01-23 17:50:42','113','宋超','goto end;'),(10,'2026-01-23 09:50:42','静态变量','static局部变量只初始化一次，存储在静态区','','','2026-01-23 17:50:42','115','朱琳','static int cnt=0');
/*!40000 ALTER TABLE `youzhiziyuan` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `ziyuanxinxi`
--

DROP TABLE IF EXISTS `ziyuanxinxi`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!40101 SET character_set_client = utf8 */;
CREATE TABLE `ziyuanxinxi` (
  `id` bigint(20) NOT NULL AUTO_INCREMENT COMMENT '主键',
  `addtime` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `ziyuanmingcheng` varchar(32) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '资源名称',
  `ziyuanjianjie` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '资源简介',
  `ziyuanshipin` longtext COLLATE utf8mb4_unicode_ci COMMENT '资源视频',
  `fabushijian` date DEFAULT NULL COMMENT '发布时间',
  `storeup_number` int(11) DEFAULT '0' COMMENT '收藏数',
  `discuss_number` int(11) DEFAULT '0' COMMENT '评论数',
  `fenlei` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '分类',
  `yonghuzhanghao` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户账号',
  `yonghuxingming` varchar(16) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '用户姓名',
  `click_number` int(11) DEFAULT '0' COMMENT '点击次数',
  `sfsh` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT '待审核' COMMENT '是否审核',
  `shhf` longtext COLLATE utf8mb4_unicode_ci COMMENT '回复内容',
  `yufashuoming` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '语法说明',
  `thumbsup_number` int(11) DEFAULT '0' COMMENT '赞',
  `crazily_number` int(11) DEFAULT '0' COMMENT '踩',
  `clicktime` datetime DEFAULT NULL COMMENT '最近点击时间',
  `hexinyufa` varchar(200) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '核心语法',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='资源信息';
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `ziyuanxinxi`
--

LOCK TABLES `ziyuanxinxi` WRITE;
/*!40000 ALTER TABLE `ziyuanxinxi` DISABLE KEYS */;
INSERT INTO `ziyuanxinxi` VALUES (1,'2026-01-23 09:50:42','条件语句','练习成绩等级判断登录验证等场景掌握条件表达式写法','','2026-01-23',1,1,'流程控制','112','邓丽',1,'是','','ifelse处理分支判断switch适合多常量匹配注意else与最近if匹配规则',1,1,'2026-01-23 17:50:42','if条件elseswitch表达式case常量break'),(2,'2026-01-23 09:50:42','数组指针','编写数组指针遍历数组代码分析内存地址指向关系','','2026-01-23',2,2,'指针进阶','118','陈雨',2,'是','','数组指针是指向整个数组的指针类型为指向数组的指针解引用需配合下标',2,2,'2026-01-23 17:50:42','int*p5intarr5p=&arr'),(3,'2026-01-23 09:50:42','位运算','或^异或～取反<<左移>>右移效率高于算术运算','','2026-01-23',3,3,'运算操作','117','高磊',3,'是','','ba^b~aa<<1a>>1',3,3,'2026-01-23 17:50:42','a&ba'),(4,'2026-01-23 09:50:42','变量定义','编写多类型变量定义代码结合内存占用理解不同类型适用场景','','2026-01-23',4,4,'基础语法','119','胡斌',4,'是','','声明不同类型变量并完成初始化变量名需以字母或下划线开头不能以数字开头区分变量声明和定义的区别',4,4,'2026-01-23 17:50:42','inta=10charb=afloatc=314'),(5,'2026-01-23 09:50:42','数组使用','编写数组排序查找去重代码理解数组名不可修改特性','','2026-01-23',5,5,'数据结构','121','田甜',5,'是','','数组是相同类型数据集合下标从0开始数组名是首元素地址注意数组越界',5,5,'2026-01-23 17:50:42','intarr5=12345charstr=helloarr2=10'),(6,'2026-01-23 09:50:42','指针变量','画图理解变量和指针的地址关系练习指针修改变量值避免野指针','','2026-01-23',6,6,'核心概念','116','郑凯',6,'是','','指针存储变量内存地址*p为解引用访问指向的变量值指针本身占4或8字节',6,6,'2026-01-23 17:50:42','inta=10int*p=&a*p=20'),(7,'2026-01-23 09:50:42','结构体','定义学生商品结构体练习结构体赋值传参理解内存布局','','2026-01-23',7,7,'复合类型','111','黄伟',7,'是','','结构体封装不同类型数据用。访问成员指针用->访问可定义结构体数组',7,7,'2026-01-23 17:50:42','structStudentcharname20intagefloatscorestu=张三18905'),(8,'2026-01-23 09:50:42','指针数组','用指针数组实现字符串排序区分指针数组和数组指针','','2026-01-23',8,8,'指针进阶','114','孙悦',8,'是','','指针数组是数组元素为指针每个元素存储变量或字符串地址常用于存储多字符串',8,8,'2026-01-23 17:50:42','int*p5=&a1&a2&a3&a4&a5char*strs=abc'),(9,'2026-01-23 09:50:42','goto语句','分析goto优缺点练习错误处理中合理使用避免滥用','','2026-01-23',9,9,'流程控制','113','宋超',9,'是','','goto无条件跳转到标签易造成代码混乱仅在错误处理等特殊场景使用',9,9,'2026-01-23 17:50:42','gotoendendprintfend'),(10,'2026-01-23 09:50:42','静态变量','编写统计函数调用次数代码对比静态变量和自动变量内存位置','','2026-01-23',10,10,'变量特性','115','朱琳',10,'是','','静态变量存储在全局区仅初始化一次局部静态变量作用域为函数内全局静态变量作用域为文件内',10,10,'2026-01-23 17:50:42','staticintcnt=0cnt++');
/*!40000 ALTER TABLE `ziyuanxinxi` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-01-24 16:47:14
